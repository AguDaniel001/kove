import type {
  AffiliateProfile,
  Product,
  ProductCategory,
} from "../../types";

export type MarketplaceTab = "products" | "storefronts";
export type SortBy = "popular" | "commission" | "price-asc" | "price-desc";

export const categories: ProductCategory[] = [
  "All",
  "Online Courses / Video & Film",
  "Music & Audio",
  "eBooks",
  "Templates",
  "Software",
  "Design",
  "Marketing",
];

export function filterProducts(
  products: Product[],
  selectedCategory: ProductCategory,
  searchQuery: string,
  sortBy: SortBy,
): Product[] {
  return products
    .filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory ||
        (selectedCategory === "Online Courses / Video & Film" &&
          (product.format === "Course" ||
            product.category.includes("Course") ||
            product.subCategory.toLowerCase().includes("film") ||
            product.subCategory.toLowerCase().includes("video") ||
            product.subCategory.toLowerCase().includes("course"))) ||
        (selectedCategory === "Music & Audio" &&
          (product.format === "Music" ||
            product.subCategory.toLowerCase().includes("music") ||
            product.subCategory.toLowerCase().includes("audio") ||
            product.subCategory.toLowerCase().includes("beats") ||
            product.subCategory.toLowerCase().includes("album"))) ||
        product.subCategory
          .toLowerCase()
          .includes(selectedCategory.toLowerCase());

      const query = searchQuery.toLowerCase();
      const matchesSearch =
        product.title.toLowerCase().includes(query) ||
        product.creatorName.toLowerCase().includes(query) ||
        product.subCategory.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "popular") return b.salesCount - a.salesCount;
      if (sortBy === "commission") return b.commissionRate - a.commissionRate;
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });
}

export function filterAffiliates(
  affiliates: AffiliateProfile[],
  search: string,
): AffiliateProfile[] {
  const query = search.toLowerCase().trim();
  if (!query) return affiliates;

  return affiliates.filter(
    (aff) =>
      aff.username.toLowerCase().includes(query) ||
      aff.name.toLowerCase().includes(query) ||
      aff.niche.toLowerCase().includes(query) ||
      aff.storefrontTitle.toLowerCase().includes(query) ||
      aff.storefrontTagline.toLowerCase().includes(query),
  );
}

export function getAffiliatesForProduct(
  affiliates: AffiliateProfile[],
  product: Product,
): AffiliateProfile[] {
  const directMatches = affiliates.filter((a) =>
    a.curatedProductIds.includes(product.id),
  );
  if (directMatches.length > 0) return directMatches;

  const category = (
    product.category +
    " " +
    product.subCategory
  ).toLowerCase();

  const nicheMatches = affiliates.filter((a) => {
    const niche = a.niche.toLowerCase();
    if (
      (category.includes("music") || category.includes("audio")) &&
      (niche.includes("music") || niche.includes("sound"))
    )
      return true;
    if (
      (category.includes("film") ||
        category.includes("video") ||
        category.includes("course")) &&
      (niche.includes("film") ||
        niche.includes("video") ||
        niche.includes("story"))
    )
      return true;
    if (
      (category.includes("template") ||
        category.includes("design") ||
        category.includes("software")) &&
      (niche.includes("saas") ||
        niche.includes("marketing") ||
        niche.includes("design"))
    )
      return true;
    return false;
  });

  if (nicheMatches.length > 0) return nicheMatches;
  return affiliates.slice(0, 2);
}
