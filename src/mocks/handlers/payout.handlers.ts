import { http } from "msw";
import { API_URL } from "../../config";
import type {
  CreatePayoutAccountPayload,
  PayoutAccount,
  PayoutRecord,
  WithdrawalRequestPayload,
  WithdrawalResponse,
} from "../../features/payouts/types";
import type { UpdateCreatorPlanPayload } from "../../features/creator/types";
import { currentUser, db } from "../db";
import {
  mockDelay,
  notFound,
  nowISO,
  ok,
  readJson,
  uid,
  unauthorized,
  validationError,
} from "../utils";

const PAYOUTS = `${API_URL}/payouts`;
const NOTIFICATIONS = `${API_URL}/notifications`;
const CREATOR = `${API_URL}/creator`;

function withdrawalFee(amount: number): number {
  if (amount <= 0) return 0;
  if (amount <= 5000) return 1;
  if (amount <= 15000) return 2;
  if (amount <= 35000) return 4;
  if (amount <= 70000) return 6;
  if (amount <= 100000) return 8;
  return 10;
}

export const payoutHandlers = [
  http.get(`${PAYOUTS}/accounts`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    return ok(db.payoutAccounts);
  }),

  http.post(`${PAYOUTS}/accounts`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    const body = await readJson<CreatePayoutAccountPayload>(request);
    const account: PayoutAccount = {
      id: uid("pa"),
      bankName: body.bankName,
      bankCode: body.bankCode,
      accountNumber: body.accountNumber,
      accountName: body.accountName,
      status: "pending",
      isDefault: db.payoutAccounts.length === 0,
      createdAt: nowISO(),
    };
    db.payoutAccounts.push(account);
    return ok(account, "Payout account added.");
  }),

  http.post(`${PAYOUTS}/accounts/:accountId/verify`, async ({ request, params }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    const account = db.payoutAccounts.find(
      (candidate) => candidate.id === params.accountId,
    );
    if (!account) return notFound("Payout account not found.");
    account.status = "verified";
    return ok(account, "Account verified.");
  }),

  http.post(`${PAYOUTS}/accounts/:accountId/default`, async ({ request, params }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    const account = db.payoutAccounts.find(
      (candidate) => candidate.id === params.accountId,
    );
    if (!account) return notFound("Payout account not found.");
    db.payoutAccounts.forEach((candidate) => {
      candidate.isDefault = candidate.id === account.id;
    });
    return ok(account, "Default account updated.");
  }),

  http.delete(`${PAYOUTS}/accounts/:accountId`, async ({ request, params }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    db.payoutAccounts = db.payoutAccounts.filter(
      (account) => account.id !== params.accountId,
    );
    return ok(null, "Payout account removed.");
  }),

  http.get(`${PAYOUTS}/history`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    return ok(db.payoutHistory);
  }),

  http.get(`${PAYOUTS}/balance`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    return ok(db.balance);
  }),

  http.post(`${PAYOUTS}/withdrawals`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    const body = await readJson<WithdrawalRequestPayload>(request);
    if (!body.amount || body.amount <= 0) {
      return validationError("Enter a valid amount.", [
        { field: "amount", message: "Enter an amount greater than zero." },
      ]);
    }
    if (body.amount > db.balance.available) {
      return validationError("Amount exceeds available balance.", [
        {
          field: "amount",
          message: "You cannot withdraw more than your available balance.",
        },
      ]);
    }
    const account = db.payoutAccounts.find(
      (candidate) => candidate.id === body.payoutAccountId,
    );
    if (!account) return notFound("Payout account not found.");

    const fee = withdrawalFee(body.amount);
    const payout: PayoutRecord = {
      id: uid("pr"),
      amount: body.amount,
      fee,
      netAmount: body.amount - fee,
      status: "queued",
      requestedAt: nowISO(),
      payoutAccountId: account.id,
    };
    db.payoutHistory.unshift(payout);
    db.balance = {
      ...db.balance,
      available: db.balance.available - body.amount,
      pending: db.balance.pending + body.amount,
    };
    const response: WithdrawalResponse = { payout, balance: db.balance };
    return ok(response, "Withdrawal requested.");
  }),
];

export const notificationHandlers = [
  http.get(`${NOTIFICATIONS}`, async ({ request }) => {
    await mockDelay();
    const url = new URL(request.url);
    const unreadOnly = url.searchParams.get("unreadOnly") === "true";
    const category = url.searchParams.get("category");
    const items = db.notifications.filter((notification) => {
      if (unreadOnly && !notification.unread) return false;
      if (category && notification.category !== category) return false;
      return true;
    });
    return ok(items);
  }),

  http.patch(`${NOTIFICATIONS}/read-all`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    db.notifications.forEach((notification) => {
      notification.unread = false;
    });
    return ok(null, "All notifications marked as read.");
  }),

  http.patch(`${NOTIFICATIONS}/:notificationId/read`, async ({ request, params }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    const notification = db.notifications.find(
      (candidate) => candidate.id === params.notificationId,
    );
    if (!notification) return notFound("Notification not found.");
    notification.unread = false;
    return ok(notification, "Notification marked as read.");
  }),
];

export const creatorHandlers = [
  http.get(`${CREATOR}/plan`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    return ok(db.creatorPlan);
  }),

  http.patch(`${CREATOR}/plan`, async ({ request }) => {
    await mockDelay();
    if (!currentUser(request)) return unauthorized();
    const body = await readJson<UpdateCreatorPlanPayload>(request);
    if (body.plan === "pro") {
      db.creatorPlan = {
        ...db.creatorPlan,
        type: "pro",
        name: "Pro",
        price: 15000,
        active: true,
      };
    } else {
      db.creatorPlan = {
        ...db.creatorPlan,
        type: "free",
        name: "Free",
        price: 0,
        active: true,
        features: ["Up to 3 products", "Standard payouts"],
      };
    }
    return ok(db.creatorPlan, "Plan updated.");
  }),
];
