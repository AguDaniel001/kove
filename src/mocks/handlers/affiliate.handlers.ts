import { http } from "msw";
import { API_URL } from "../../config";
import type {
  AffiliateApplication,
  ApplyToCampaignPayload,
  RespondToInvitationPayload,
  UpdateAffiliateProfilePayload,
} from "../../features/affiliate/types";
import type {
  CreateReferralLinkPayload,
  ReferralStats,
  ReferralStatsPeriod,
} from "../../features/tracking/types";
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

const AFFILIATE = `${API_URL}/affiliate`;
const CAMPAIGNS = `${API_URL}/campaigns`;

function currentAffiliateId(request: Request): string | null {
  const user = currentUser(request);
  return user?.id ?? null;
}

export const affiliateHandlers = [
  http.get(`${AFFILIATE}/profile`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    return ok(db.affiliateProfile);
  }),

  http.patch(`${AFFILIATE}/profile`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    const body = await readJson<UpdateAffiliateProfilePayload>(request);
    Object.assign(db.affiliateProfile, body);
    return ok(db.affiliateProfile, "Profile updated.");
  }),

  http.get(`${AFFILIATE}/applications`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    const status = new URL(request.url).searchParams.get("status");
    const filtered = status
      ? db.applications.filter((application) => application.status === status)
      : db.applications;
    return ok(paginate(filtered, request.url));
  }),

  http.post(`${AFFILIATE}/applications`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<ApplyToCampaignPayload>(request);
    const campaign = db.campaigns.find((candidate) => candidate.id === body.campaignId);
    if (!campaign) return notFound("Campaign not found.");
    const existing = db.applications.find(
      (application) =>
        application.campaignId === campaign.id &&
        application.affiliateId === user.id,
    );
    if (existing) {
      return ok(existing, "You already applied to this campaign.");
    }
    const application: AffiliateApplication = {
      id: uid("a"),
      campaignId: campaign.id,
      productId: campaign.productId,
      productTitle: campaign.productTitle,
      productCover: campaign.productCover,
      affiliateId: user.id,
      applicantName: user.name,
      applicantHandle: user.username ? `@${user.username}` : "@affiliate",
      applicantAvatar: user.avatar,
      applicantBio: user.bio,
      socialLinks: body.socialLinks ?? [],
      status: "pending",
      submittedAt: nowISO(),
      commissionRate: campaign.commissionRate,
      clicks: 0,
      conversions: 0,
      earnings: 0,
    };
    db.applications.unshift(application);
    campaign.affiliateCount += 1;
    return ok(application, "Application submitted.");
  }),

  http.get(`${AFFILIATE}/invitations`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    return ok(db.invitations);
  }),

  http.post(
    `${AFFILIATE}/invitations/:invitationId/respond`,
    async ({ request, params }) => {
      await mockDelay();
      const user = currentUser(request);
      if (!user) return unauthorized();
      const invitation = db.invitations.find(
        (candidate) => candidate.id === params.invitationId,
      );
      if (!invitation) return notFound("Invitation not found.");
      const body = await readJson<RespondToInvitationPayload>(request);
      invitation.status = body.action === "accept" ? "accepted" : "declined";
      invitation.respondedAt = nowISO();

      if (body.action === "accept") {
        const exists = db.applications.find(
          (application) =>
            application.productId === invitation.productId &&
            application.affiliateId === user.id,
        );
        if (!exists) {
          const application: AffiliateApplication = {
            id: uid("a"),
            productId: invitation.productId,
            productTitle: invitation.productTitle,
            affiliateId: user.id,
            applicantName: user.name,
            applicantHandle: user.username ? `@${user.username}` : "@affiliate",
            applicantAvatar: user.avatar,
            applicantBio: user.bio,
            socialLinks: [],
            status: "approved",
            submittedAt: nowISO(),
            commissionRate: invitation.offeredCommissionRate,
            clicks: 0,
            conversions: 0,
            earnings: 0,
            uniqueRefCode: `KOVE-${user.id.toUpperCase()}`,
          };
          db.applications.unshift(application);
        }
      }

      return ok(invitation, "Invitation updated.");
    },
  ),

  http.get(`${AFFILIATE}/commissions/summary`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    const totalEarned = db.commissions.reduce(
      (sum, commission) => sum + commission.amount,
      0,
    );
    const pending = db.commissions
      .filter((commission) => commission.status === "pending")
      .reduce((sum, commission) => sum + commission.amount, 0);
    const paid = db.commissions
      .filter((commission) => commission.status === "paid")
      .reduce((sum, commission) => sum + commission.amount, 0);
    return ok({ totalEarned, pending, paid });
  }),

  http.get(`${AFFILIATE}/commissions`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    return ok(db.commissions);
  }),

  http.get(`${AFFILIATE}/links`, async ({ request }) => {
    await mockDelay();
    if (!currentAffiliateId(request)) return unauthorized();
    return ok(db.links);
  }),

  http.post(`${AFFILIATE}/links`, async ({ request }) => {
    await mockDelay();
    const user = currentUser(request);
    if (!user) return unauthorized();
    const body = await readJson<CreateReferralLinkPayload>(request);
    const product = db.products.find(
      (candidate) => candidate.id === body.productId,
    );
    if (!product) return notFound("Product not found.");
    const code = `KOVE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const link = {
      id: uid("l"),
      applicationId: body.applicationId,
      productId: product.id,
      productTitle: product.title,
      productCover: product.coverImage,
      code,
      url: `https://kove.example/p/${product.slug ?? product.id}?ref=${code}`,
      clicks: 0,
      conversions: 0,
      earnings: 0,
      isActive: true,
      createdAt: nowISO(),
    };
    db.links.unshift(link);
    return ok(link, "Tracking link created.");
  }),

  http.delete(`${AFFILIATE}/links/:linkId`, async ({ params }) => {
    await mockDelay();
    db.links = db.links.filter((link) => link.id !== params.linkId);
    return ok(null, "Tracking link removed.");
  }),

  http.get(`${AFFILIATE}/links/:linkId/stats`, async ({ request, params }) => {
    await mockDelay();
    const link = db.links.find((candidate) => candidate.id === params.linkId);
    if (!link) return notFound("Tracking link not found.");
    const period =
      (new URL(request.url).searchParams.get("period") as ReferralStatsPeriod) ??
      "30d";
    const multiplier =
      period === "7d" ? 0.25 : period === "90d" ? 2.4 : period === "all" ? 5 : 1;
    const clicks = Math.round(link.clicks * multiplier);
    const conversions = Math.round(link.conversions * multiplier);
    const earnings = Math.round(link.earnings * multiplier);
    const stats: ReferralStats = {
      linkId: link.id,
      period,
      clicks,
      conversions,
      earnings,
      revenue: earnings * 4,
      conversionRate: clicks > 0 ? Number(((conversions / clicks) * 100).toFixed(2)) : 0,
    };
    return ok(stats);
  }),
];

export const campaignHandlers = [
  http.get(`${CAMPAIGNS}`, async ({ request }) => {
    await mockDelay();
    const url = new URL(request.url);
    const search = url.searchParams.get("search")?.toLowerCase();
    const category = url.searchParams.get("category");
    const filtered = db.campaigns.filter((campaign) => {
      if (search && !campaign.productTitle.toLowerCase().includes(search)) {
        return false;
      }
      if (category && campaign.category !== category) return false;
      return campaign.status === "open";
    });
    return ok(paginate(filtered, request.url));
  }),

  http.get(`${CAMPAIGNS}/:campaignId`, async ({ params }) => {
    await mockDelay();
    const campaign = db.campaigns.find(
      (candidate) => candidate.id === params.campaignId,
    );
    if (!campaign) return notFound("Campaign not found.");
    return ok(campaign);
  }),
];
