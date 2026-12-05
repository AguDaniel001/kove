import { useRef, useState } from "react";
import { FileArchive, FileText, Music, Video } from "lucide-react";
import type { Product, ProductCategory } from "../../types";
import { ALLOWED_CHANNELS, DEFAULT_PRODUCT_COVER } from "./createProduct.data";
import type {
  CreateProductModalProps,
  FormatInfo,
  ProductFormat,
  UploadedFile,
} from "./types";
import type { CreateProductModalModel } from "./CreateProductModalModel";
export type { CreateProductModalModel } from "./CreateProductModalModel";

const FORMAT_INFO: Record<ProductFormat, FormatInfo> = {
  Course: { icon: Video },
  Music: { icon: Music },
  eBook: { icon: FileText },
  Templates: { icon: FileArchive },
  Software: { icon: FileArchive },
  "Event Ticket": { icon: FileText },
};

const FORMAT_ACCEPT_TYPES: Record<ProductFormat, string> = {
  Course: ".mp4,.mov,.mkv,.avi,.zip",
  Music: ".mp3,.wav,.flac,.aac,.zip",
  eBook: ".pdf,.epub,.mobi",
  Templates: ".zip,.fig,.json,.pdf",
  Software: ".zip,.dmg,.exe,.pkg",
  "Event Ticket": ".pdf,.png,.jpg",
};

const DEFAULT_PRODUCT_TERMS =
  "Describe the product accurately. Use official assets only. Disclose affiliate links. No spam or trademark bidding. Refunds reverse unreleased commission.";
const MAX_PRODUCT_FILE_SIZE = 2.5 * 1024 * 1024 * 1024;

export function useCreateProductModal({
  onClose,
  onCreateProduct,
  creatorPlan = "free",
}: Omit<CreateProductModalProps, "isOpen">): CreateProductModalModel {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ProductCategory>(
    "Online Courses / Video & Film",
  );
  const [subCategory, setSubCategory] = useState("");
  const [format, setFormat] = useState<ProductFormat>("Course");
  const [price, setPrice] = useState(12000);
  const [commissionRate, setCommissionRate] = useState(
    creatorPlan === "pro" ? 15 : 20,
  );
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [coverImage, setCoverImage] = useState(DEFAULT_PRODUCT_COVER);
  const [coverFileName, setCoverFileName] = useState<string | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const IconComponent = FORMAT_INFO[format].icon;

  const handleProductFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_PRODUCT_FILE_SIZE) {
      setFormError("Product files must be 2.5 GB or smaller.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setFormError(null);
    if (uploadedFile) URL.revokeObjectURL(uploadedFile.url);
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);
    const url = URL.createObjectURL(file);
    setUploadedFile({
      name: file.name,
      size: `${sizeInMb} MB`,
      url,
    });
  };

  const handleCoverFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setCoverImage(URL.createObjectURL(file));
    setCoverFileName(file.name);
  };

  const handleRemoveFile = () => {
    if (uploadedFile) URL.revokeObjectURL(uploadedFile.url);
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCreateProduct = (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (!title.trim()) {
      setFormError("Please enter a product title.");
      return;
    }
    if (!Number.isFinite(price) || price < 500) {
      setFormError("Price must be at least ₦500.");
      return;
    }
    if (!uploadedFile) {
      setFormError("Please upload your product file.");
      return;
    }

    const minimumCommission = creatorPlan === "pro" ? 15 : 20;
    if (
      !Number.isFinite(commissionRate) ||
      !Number.isInteger(commissionRate) ||
      commissionRate < minimumCommission ||
      commissionRate > 25
    ) {
      setFormError(
        `Enter a commission between ${minimumCommission}% and 25%.`,
      );
      return;
    }

    const product: Product = {
      id: `prod-${Date.now()}`,
      title: title.trim(),
      category,
      subCategory: subCategory.trim() || category,
      format,
      price,
      commissionRate,
      rating: 0,
      reviewCount: 0,
      creatorName: "Tayo Studios",
      creatorHandle: "@tayostudios",
      creatorAvatar: "/images/photo-1534528741775-53994a69daeb-w150.jpg",
      coverImage,
      galleryImages: [coverImage],
      description: description.trim(),
      videoUrl: format === "Course" ? uploadedFile.url : undefined,
      audioUrl: format === "Music" ? uploadedFile.url : undefined,
      features: [
        `Includes ${uploadedFile.name}`,
        "Lifetime access",
        "Creator support",
      ],
      requirements: ["Disclose affiliate links", "No deceptive claims"],
      marketingAssets: [
        {
          title: `Promotional Media Kit for ${title.trim()}`,
          type: format === "Course" ? "Trailer" : "Poster",
          size: uploadedFile.size,
          downloadUrl: uploadedFile.url,
        },
      ],
      salesCount: 0,
      totalAffiliates: 0,
      instantDownload: true,
      publishedDate: "Just now",
      status: "in_review",
      termsAndConditions: DEFAULT_PRODUCT_TERMS,
      allowedChannels: [...ALLOWED_CHANNELS],
    };

    onCreateProduct(product);
    onClose();
  };

  return {
    onClose,
    title,
    setTitle,
    category,
    setCategory,
    subCategory,
    setSubCategory,
    format,
    setFormat,
    price,
    setPrice,
    commissionRate,
    setCommissionRate,
    description,
    setDescription,
    formError,
    uploadedFile,
    fileInputRef,
    coverImage,
    coverFileName,
    coverInputRef,
    creatorPlan,
    getAcceptTypes: () => FORMAT_ACCEPT_TYPES[format],
    IconComponent,
    handleProductFileChange,
    handleCoverFileChange,
    handleRemoveFile,
    handleCreateProduct,
  };
}
