import type { Country } from "./common.js";

export interface CheckoutAddress {
  id: string;
  label?: string | null;
  companyName?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  street: string;
  zip: string;
  city: string;
  countryCode: string;
  country: string;
  phone?: string | null;
  vatId?: string | null;
  isDefault?: boolean;
}

export interface CreditCheckProviderInfo {
  id: string;
  label: string;
  name: string;
  address: string;
  register: string | null;
  privacyUrl: string;
  accountType: string;
}

export interface CreditCheckClientConfig {
  active: boolean;
  requiresConsent: boolean;
  consentVersion: string;
  provider: CreditCheckProviderInfo | null;
  requiresFor: {
    invoice: boolean;
    business_fund: boolean;
    lastschrift: boolean;
    contract: boolean;
  };
  /** Minimum order amount per method; null = no check. */
  minimumAmounts?: {
    invoice: number | null;
    business_fund: number | null;
    lastschrift: number | null;
    contract: number | null;
  };
}

export interface CheckoutBootstrap {
  success: boolean;
  addresses: CheckoutAddress[];
  countries: Country[];
  netPointsBalance: { points: number; eurValue: number } | null;
  businessBillingConfig: {
    invoiceEnabled: boolean;
    /** Account-level block: this account must not buy on invoice. */
    invoicePaymentBlocked?: boolean;
    hasActiveFund: boolean;
    anchorDay: number | null;
  } | null;
  familyBillingConfig: {
    groupId: string;
    walletBalance: number;
    billingMode?: string;
    billingPriority?: string;
    requirePaymentApproval?: boolean;
    sharedBalance?: boolean;
    userRole?: string;
    userBillingMode?: string;
    accountLocked?: boolean;
  } | null;
  savedPaymentMethods: {
    hasValid: boolean;
    defaultLabel: string | null;
    defaultMandateId: string | null;
  } | null;
  creditCheck?: CreditCheckClientConfig | null;
  sepaMandates?: Array<{
    id: string;
    scope: string;
    maskedIban: string;
    mandateReference: string;
    accountHolderName?: string;
    debtorName?: string;
    isDefault?: boolean;
    label?: string | null;
  }>;
}

export interface CheckoutCartLine {
  lineId: string;
  productId: string;
  productName: string;
  quantity: number;
  billingCycle: number;
  itemType: "new";
  customization?: { vcores?: number; memory?: number; storage?: number };
  locationId?: string;
}

export interface CartValidateResponse {
  success: boolean;
  unavailable?: Array<{ lineId: string; productName: string }>;
}

export interface CalculatePayload {
  items: Array<Record<string, unknown>>;
  countryCode?: string;
  hasVatId?: boolean;
  vatNumber?: string;
  lang?: string;
}

export interface CheckoutAdditionalFee {
  ruleId: string;
  name: string;
  description?: string;
  interval: "month" | "quarter" | "year";
  periodKey: string;
  periodLabel: string;
  storageGb: number;
  amountNet: number;
  amountGross: number;
  feeKey: string;
  serviceId?: string | null;
}

export interface CartCalculateResponse {
  success: boolean;
  items?: Array<{ productId: string; productName: string; total: number; quantity?: number }>;
  subtotal?: number;
  tax?: number;
  total?: number;
  firstMonthAmount?: number;
  additionalFees?: CheckoutAdditionalFee[];
  taxName?: string;
  taxRatePercent?: number;
  isVatFree?: boolean;
}

export type CheckoutPaymentMethod =
  | "mollie"
  | "mollie_saved"
  | "sepa"
  | "lastschrift"
  | "guthaben"
  | "invoice"
  | "businessfund"
  | "family_wallet";

export interface CheckoutSubmitPayload {
  items: Array<Record<string, unknown>>;
  paymentMethod: CheckoutPaymentMethod;
  savedMandateId?: string;
  sepaMandateId?: string;
  couponCode?: string;
  affiliateCode?: string;
  netPointsRedeemEur?: number;
  billingAddressId?: string;
  billingAddress?: {
    label?: string;
    companyName?: string;
    firstName?: string;
    lastName?: string;
    street: string;
    zip: string;
    city: string;
    countryCode: string;
    country: string;
    phone?: string;
    vatId?: string;
    isDefault?: boolean;
  };
  newsletterOptIn?: boolean;
  lang?: string;
  /** Explicit checkbox consent to a credit check when one is required. */
  creditCheckConsent?: boolean;
  /**
   * Boxes the customer ticked: `terms` and one withdrawal notice. The order is
   * refused with `checkoutConsentsRequired` without them; the wording is stored as evidence.
   */
  consents: Array<"terms" | "withdrawal" | "withdrawalPreorder" | "withdrawalMixed">;
}

export interface CheckoutSubmitResponse {
  success: boolean;
  subscriptionIds?: string[];
  invoiceId?: string;
  redirectUrl?: string;
  processing?: boolean;
  orderId?: string;
  sepaDetails?: {
    iban: string;
    bic: string;
    bankName?: string;
    amount: number;
    reference: string;
  };
}
