import type { Product, ViewMode } from "../../../types";
import { Grid, Inline, Section, Stack } from "@/layout";
import { DaText } from "../../../components/ui";

interface FeaturedProductsProps {
  featuredProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
}

export function FeaturedProducts({
  featuredProducts,
  onSelectProduct,
  onNavigate,
}: FeaturedProductsProps) {
  return (
    <Section
      container="wide"
      padding="none"
      className="bg-white border-y border-border-soft py-16 lg:px-8"
    >
      <Stack
        gap="md"
        className="sm:flex-row sm:items-end justify-between mb-8"
      >
        <div>
          <DaText variant="overline" tag="div" className="mb-1 text-xs">
            Marketplace
          </DaText>
          <DaText variant="sectionTitle">
            Featured Products
          </DaText>
        </div>
      </Stack>

      <Grid
        gap="lg"
        className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {featuredProducts.slice(0, 4).map((product) => (
          <Stack
            key={product.id}
            onClick={() => {
              onSelectProduct(product);
              onNavigate("product-detail");
            }}
            gap="none"
            className="group bg-surface rounded-xl border border-border-card overflow-hidden hover:border-neutral-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="aspect-[4/3] bg-neutral-100 overflow-hidden relative">
              <img
                src={product.coverImage}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
              />
              <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-semibold text-primary shadow-xs">
                {product.commissionRate}% comm.
              </div>
            </div>

            <Stack gap="none" justify="between" className="p-4 flex-1">
              <div>
              <DaText
                variant="bodySmall"
                tag="div"
                className="mb-1 font-medium"
              >
                {product.subCategory} · {product.format}
              </DaText>
              <DaText
                variant="itemTitle"
                tag="h3"
                className="line-clamp-1 transition-colors group-hover:text-primary"
              >
                {product.title}
              </DaText>
              </div>

              <Inline
                justify="between"
                className="pt-3 mt-3 border-t border-border-faint"
              >
                <div>
                  <DaText variant="bodyMuted" tag="span" color="muted">
                    Price
                  </DaText>
                  <DaText variant="price" tag="p">
                    ₦{product.price.toLocaleString()}
                  </DaText>
                </div>
                <DaText
                  variant="linkLabel"
                  tag="span"
                  className="group-hover:underline"
                >
                  Apply →
                </DaText>
              </Inline>
            </Stack>
          </Stack>
        ))}
      </Grid>
    </Section>
  );
}
