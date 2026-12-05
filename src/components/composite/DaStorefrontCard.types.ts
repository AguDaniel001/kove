import type { AffiliateProfile, Product } from "../../types";

export interface DaStorefrontCardProps {
  affiliate: AffiliateProfile;
  products: Product[];
  onOpen: (affiliate: AffiliateProfile) => void;
}
