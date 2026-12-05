import type { Product } from "../types";
import { PRODUCT_GROUP_1 } from "./products/group1.data";
import { PRODUCT_GROUP_2 } from "./products/group2.data";
import { PRODUCT_GROUP_3 } from "./products/group3.data";
import { PRODUCT_GROUP_4 } from "./products/group4.data";

export const INITIAL_PRODUCTS: Product[] = [
  ...PRODUCT_GROUP_1,
  ...PRODUCT_GROUP_2,
  ...PRODUCT_GROUP_3,
  ...PRODUCT_GROUP_4
];
