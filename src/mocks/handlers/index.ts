import {
  authHandlers,
  kycHandlers,
  userHandlers,
} from "./auth.handlers";
import {
  checkoutHandlers,
  libraryHandlers,
  productHandlers,
  ticketHandlers,
} from "./commerce.handlers";
import {
  affiliateHandlers,
  campaignHandlers,
} from "./affiliate.handlers";
import {
  creatorHandlers,
  notificationHandlers,
  payoutHandlers,
} from "./payout.handlers";

export const handlers = [
  ...authHandlers,
  ...userHandlers,
  ...kycHandlers,
  ...productHandlers,
  ...ticketHandlers,
  ...checkoutHandlers,
  ...libraryHandlers,
  ...affiliateHandlers,
  ...campaignHandlers,
  ...payoutHandlers,
  ...notificationHandlers,
  ...creatorHandlers,
];
