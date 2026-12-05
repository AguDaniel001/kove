import type { ProductCategory } from "../../types";
import type {
  CreateProductModalProps,
  FormatInfo,
  ProductFormat,
  UploadedFile,
} from "./types";

export interface CreateProductModalModel {
  onClose: () => void;
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  category: ProductCategory;
  setCategory: React.Dispatch<React.SetStateAction<ProductCategory>>;
  subCategory: string;
  setSubCategory: React.Dispatch<React.SetStateAction<string>>;
  format: ProductFormat;
  setFormat: React.Dispatch<React.SetStateAction<ProductFormat>>;
  price: number;
  setPrice: React.Dispatch<React.SetStateAction<number>>;
  commissionRate: number;
  setCommissionRate: React.Dispatch<React.SetStateAction<number>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  formError: string | null;
  uploadedFile: UploadedFile | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  coverImage: string;
  coverFileName: string | null;
  coverInputRef: React.RefObject<HTMLInputElement | null>;
  creatorPlan: NonNullable<CreateProductModalProps['creatorPlan']>;
  getAcceptTypes: () => string;
  IconComponent: FormatInfo['icon'];
  handleProductFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleCoverFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveFile: () => void;
  handleCreateProduct: (event: React.FormEvent) => void;
}
