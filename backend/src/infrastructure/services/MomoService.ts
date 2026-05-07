import { MomoAdapter, type MomoConfig } from "@vn-payment/momo";
import type {
  CreateOrderInput,
  VerifyWebhookInput,
  CreateOrderResult,
  VerifyWebhookResult,
} from "@vn-payment/core";

export class MomoService {
  private readonly momo?: MomoAdapter;

  constructor() {
    const partnerCode = process.env.MOMO_PARTNER_CODE;
    const accessKey = process.env.MOMO_ACCESS_KEY;
    const secretKey = process.env.MOMO_SECRET_KEY;

    if (partnerCode && accessKey && secretKey) {
      const config: MomoConfig = {
        partnerCode,
        accessKey,
        secretKey,
        env: (process.env.MOMO_ENV as "production" | "sandbox") || "sandbox",
      };

      this.momo = new MomoAdapter(config);
    } else {
      const missing = [];
      if (!partnerCode) missing.push("MOMO_PARTNER_CODE");
      if (!accessKey) missing.push("MOMO_ACCESS_KEY");
      if (!secretKey) missing.push("MOMO_SECRET_KEY");
      console.warn(`MoMo is not fully configured. Missing: ${missing.join(", ")}`);
    }
  }

  async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
    if (!this.momo) {
      throw new Error(`MoMo is not configured. Please check environment variables: MOMO_PARTNER_CODE, MOMO_ACCESS_KEY, MOMO_SECRET_KEY.`);
    }
    return this.momo.createOrder(input);
  }

  async verifyWebhook(input: VerifyWebhookInput): Promise<VerifyWebhookResult> {
    if (!this.momo) {
      throw new Error(`MoMo is not configured. Please check environment variables: MOMO_PARTNER_CODE, MOMO_ACCESS_KEY, MOMO_SECRET_KEY.`);
    }
    return this.momo.verifyWebhook(input);
  }
}
