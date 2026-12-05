import type { Product } from "../../../types";
import { Inline, Stack } from "@/layout";
import { DaButton } from "../../../components/ui";

interface ProductGalleryProps {
  product: Product;
  activeImageIndex: number;
  onSelectImage: (index: number) => void;
}

export function ProductGallery({
  product,
  activeImageIndex,
  onSelectImage,
}: ProductGalleryProps) {
  return (
    <Stack gap="md" className="lg:col-span-6">
      <div className="bg-white rounded-2xl border border-border-card p-4 shadow-xs">
        <div className="aspect-[4/3.8] rounded-xl overflow-hidden bg-neutral-100 relative flex items-center justify-center">
          <img
            src={product.galleryImages[activeImageIndex] || product.coverImage}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <Inline gap="md" className="gap-3">
        {product.galleryImages.map((img, idx) => (
          <DaButton
            key={idx}
            variant="ghost"
            size="none"
            onClick={() => onSelectImage(idx)}
            ariaLabel={`View image ${idx + 1}`}
            className={`h-16 w-20 overflow-hidden rounded-lg border-2 p-0 transition-all ${
              activeImageIndex === idx
                ? "border-primary shadow-xs scale-102"
                : "border-transparent opacity-70 hover:bg-transparent hover:opacity-100"
            }`}
          >
            <img
              src={img}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          </DaButton>
        ))}
      </Inline>
    </Stack>
  );
}
