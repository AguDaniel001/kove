import { http } from "msw";
import { API_URL } from "../../config";
import type {
  CreateProductPayload,
  CreateTicketTypePayload,
  FileUploadResponse,
  Product,
  ProductStatus,
  ProductPublishTarget,
  PublishProductPayload,
  TicketType,
  UpdateProductPayload,
  UpdateTicketTypePayload,
} from "../../features/products/types";
import type {
  InitializeCheckoutPayload,
  InitializeCheckoutResponse,
  LibraryItem,
  PaymentMethod,
  Purchase,
  VerifyPaymentPayload,
} from "../../features/checkout/types";
import { currentUser, db } from "../db";
import {
  mockDelay,
  notFound,
  nowISO,
  ok,
  paginate,
  readJson,
  uid,
  unauthorized,
} from "../utils";

const PRODUCTS = `${API_URL}/products`;
const CHECKOUT = `${API_URL}/checkout`;
const LIBRARY = `${API_URL}/library`;

const statusMap: Record<ProductPublishTarget, ProductStatus> = {
  draft: "draft",
  review: "in_review",
  published: "published",
};

interface PendingCheckout {
  productId: string;
  email: string;
  paymentMethod: PaymentMethod;
  affiliateCode?: string;
}

const pendingCheckouts = new Map<string, PendingCheckout>();

function findProduct(productId: string | readonly string[] | undefined): Product | undefined {
  return db.products.find((product) => product.id === productId);
}

export const productHandlers = [
  http.get(`${PRODUCTS}`, async ({ request }) => {
    await mockDelay();
    const url = new URL(request.url);
    const search = url.searchParams.get("search")?.toLowerCase();
    const category = url.searchParams.get("category");
    const format = url.searchParams.get("format");
    const creatorId = url.searchParams.get("creatorId");
    const status = url.searchParams.get("status");

    const filtered = db.products.filter((product) => {
      if (search && !product.title.toLowerCase().includes(search)) return false;
      if (category && product.category !== category) return false;
      if (format && product.format !== format) return false;
      if (creatorId && product.creatorId !== creatorId) return false;
      if (status && product.status !== status) return false;
      return true;
    });

    return ok(paginate(filtered, request.url));
  }),

  http.get(`${PRODUCTS}/:productId`, async ({ params }) => {
    await mockDelay();
    const product = findProduct(params.productId);
    if (!product) return notFound("Product not found.");
    return ok(product);
  }),

  http.post(`${PRODUCTS}`, async ({ request }) => {
    await mockDelay();
    const creator = currentUser(request);
    if (!creator) return unauthorized();
    const body = await readJson<CreateProductPayload>(request);
    const product: Product = {
      id: uid("p"),
      title: body.title,
      slug: body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      description: body.description,
      category: body.category,
      subCategory: body.subCategory,
      format: body.format,
      price: body.price,
      currency: "NGN",
      commissionRate: body.commissionRate,
      status: "draft",
      creatorId: creator.id,
      creatorName: creator.name,
      creatorHandle: creator.username ? `@${creator.username}` : "@creator",
      creatorAvatar: creator.avatar,
      coverImage:
        body.coverImage || "/images/photo-1499750310107-5fef28a66643-w800.jpg",
      galleryImages: body.galleryImages ?? [],
      features: body.features ?? [],
      requirements: body.requirements ?? [],
      videoUrl: body.videoUrl,
      audioUrl: body.audioUrl,
      instantDownload: body.instantDownload ?? true,
      totalAffiliates: 0,
      salesCount: 0,
      rating: 0,
      reviewCount: 0,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    db.products.unshift(product);
    return ok(product, "Product created.");
  }),

  http.patch(`${PRODUCTS}/:productId`, async ({ request, params }) => {
    await mockDelay();
    const product = findProduct(params.productId);
    if (!product) return notFound("Product not found.");
    const body = await readJson<UpdateProductPayload>(request);
    Object.assign(product, body, { updatedAt: nowISO() });
    return ok(product, "Product updated.");
  }),

  http.delete(`${PRODUCTS}/:productId`, async ({ params }) => {
    await mockDelay();
    const productId = params.productId;
    db.products = db.products.filter((product) => product.id !== productId);
    db.tickets = db.tickets.filter((ticket) => ticket.productId !== productId);
    return ok(null, "Product deleted.");
  }),

  http.post(`${PRODUCTS}/:productId/publish`, async ({ request, params }) => {
    await mockDelay();
    const product = findProduct(params.productId);
    if (!product) return notFound("Product not found.");
    const body = await readJson<PublishProductPayload>(request);
    product.status = statusMap[body.target];
    if (body.target === "published") product.publishedAt = nowISO();
    product.updatedAt = nowISO();
    return ok(product, "Product updated.");
  }),

  http.post(`${PRODUCTS}/:productId/cover`, async ({ request }) => {
    await mockDelay();
    const form = await request.formData();
    const file = form.get("file");
    const response: FileUploadResponse = {
      url: "/images/photo-1460925895917-afdab827c52f-w1200.jpg",
      fileName: file instanceof File ? file.name : "cover.jpg",
    };
    return ok(response, "Cover uploaded.");
  }),

  http.post(`${PRODUCTS}/:productId/gallery`, async ({ request }) => {
    await mockDelay();
    const form = await request.formData();
    const file = form.get("file");
    const response: FileUploadResponse = {
      url: "/images/photo-1517842645767-c639042777db-w800.jpg",
      fileName: file instanceof File ? file.name : "gallery.jpg",
    };
    return ok(response, "Image uploaded.");
  }),
];

export const ticketHandlers = [
  http.get(`${PRODUCTS}/:productId/tickets`, async ({ params }) => {
    await mockDelay();
    const tickets = db.tickets.filter(
      (ticket) => ticket.productId === params.productId,
    );
    return ok(tickets);
  }),

  http.post(`${PRODUCTS}/:productId/tickets`, async ({ request, params }) => {
    await mockDelay();
    const product = findProduct(params.productId);
    if (!product) return notFound("Product not found.");
    const body = await readJson<CreateTicketTypePayload>(request);
    const ticket: TicketType = {
      id: uid("t"),
      productId: product.id,
      name: body.name,
      description: body.description,
      price: body.price,
      currency: product.currency,
      quantityTotal: body.quantityTotal,
      quantitySold: 0,
      salesStart: body.salesStart,
      salesEnd: body.salesEnd,
      status: "active",
    };
    db.tickets.push(ticket);
    return ok(ticket, "Ticket added.");
  }),

  http.patch(
    `${PRODUCTS}/:productId/tickets/:ticketId`,
    async ({ request, params }) => {
      await mockDelay();
      const ticket = db.tickets.find(
        (candidate) =>
          candidate.id === params.ticketId &&
          candidate.productId === params.productId,
      );
      if (!ticket) return notFound("Ticket not found.");
      const body = await readJson<UpdateTicketTypePayload>(request);
      Object.assign(ticket, body);
      return ok(ticket, "Ticket updated.");
    },
  ),

  http.delete(
    `${PRODUCTS}/:productId/tickets/:ticketId`,
    async ({ params }) => {
      await mockDelay();
      db.tickets = db.tickets.filter(
        (ticket) =>
          !(
            ticket.id === params.ticketId &&
            ticket.productId === params.productId
          ),
      );
      return ok(null, "Ticket removed.");
    },
  ),
];

export const checkoutHandlers = [
  http.post(`${CHECKOUT}/initialize`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<InitializeCheckoutPayload>(request);
    const product = findProduct(body.productId);
    if (!product) return notFound("Product not found.");
    const reference = `KOVE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    pendingCheckouts.set(reference, {
      productId: product.id,
      email: body.email,
      paymentMethod: body.paymentMethod,
      affiliateCode: body.affiliateCode,
    });
    const response: InitializeCheckoutResponse = {
      reference,
      authorizationUrl: `https://checkout.paystack.example/${reference}`,
      amount: product.price,
      currency: product.currency,
    };
    return ok(response, "Checkout initialized.");
  }),

  http.post(`${CHECKOUT}/verify`, async ({ request }) => {
    await mockDelay();
    const body = await readJson<VerifyPaymentPayload>(request);
    const pending = pendingCheckouts.get(body.reference);
    if (!pending) return notFound("Payment reference not found.");
    const product = findProduct(pending.productId);
    if (!product) return notFound("Product not found.");

    const purchase: Purchase = {
      id: uid("pur"),
      reference: body.reference,
      productId: product.id,
      productTitle: product.title,
      buyerEmail: pending.email,
      amount: product.price,
      currency: product.currency,
      status: "paid",
      paymentMethod: pending.paymentMethod,
      affiliateCode: pending.affiliateCode,
      purchasedAt: nowISO(),
      createdAt: nowISO(),
    };
    db.purchases.unshift(purchase);

    const item: LibraryItem = {
      id: uid("lib"),
      productId: product.id,
      title: product.title,
      format: product.format,
      coverImage: product.coverImage,
      purchasedAt: nowISO(),
      downloadUrl: `/downloads/${product.slug ?? product.id}.zip`,
      fileSize: "1.2 MB",
      videoUrl: product.videoUrl,
      audioUrl: product.audioUrl,
      contentSnippet: product.description.slice(0, 140),
      progress: 0,
    };
    db.library.unshift(item);
    pendingCheckouts.delete(body.reference);
    return ok(purchase, "Payment confirmed.");
  }),
];

export const libraryHandlers = [
  http.get(`${LIBRARY}`, async ({ request }) => {
    await mockDelay();
    const url = new URL(request.url);
    const search = url.searchParams.get("search")?.toLowerCase();
    const format = url.searchParams.get("format");
    const items = db.library.filter((item) => {
      if (search && !item.title.toLowerCase().includes(search)) return false;
      if (format && item.format !== format) return false;
      return true;
    });
    return ok(items);
  }),

  http.get(`${LIBRARY}/:itemId`, async ({ params }) => {
    await mockDelay();
    const item = db.library.find((candidate) => candidate.id === params.itemId);
    if (!item) return notFound("Library item not found.");
    return ok(item);
  }),
];
