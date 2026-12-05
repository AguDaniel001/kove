import type { CreatorPlanType, ProductCategory } from '../../types';
import type { ComponentType } from 'react';

export type ProductFormat =
  | 'eBook'
  | 'Course'
  | 'Music'
  | 'Templates'
  | 'Software'
  | 'Event Ticket';

export interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProduct: (product: import('../../types').Product) => void;
  creatorPlan?: CreatorPlanType;
}

export interface UploadedFile {
  name: string;
  size: string;
  url: string;
}

export interface FormatInfo {
  icon: ComponentType<{ className?: string }>;
}
export type { CreatorPlanType, ProductCategory };
