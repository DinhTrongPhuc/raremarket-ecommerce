import { ZalopayAdapter, type ZalopayConfig } from "@vn-payment/zalopay";
import type {
  CreateOrderInput,
  VerifyWebhookInput,
  CreateOrderResult,
  VerifyWebhookResult,
} from "@vn-payment/core";

export class ZaloPayService {
  private readonly zalopay?: ZalopayAdapter;

  constructor() {
    const appId = process.env.ZALOPAY_APP_ID;
    const key1 = process.env.ZALOPAY_KEY1;
    const key2 = process.env.ZALOPAY_KEY2;

    if (appId && key1 && key2) {
      const config: ZalopayConfig = {
        appId,
        key1,
        key2,
        env: (process.env.ZALOPAY_ENV as "production" | "sandbox") || "sandbox",
      };

      // @ts-ignore - ZaloPay API requires appId to be a number
      if (!isNaN(Number(config.appId))) {
        // @ts-ignore
        config.appId = Number(config.appId);
      }

      this.zalopay = new ZalopayAdapter(config);
    } else {
      const missing = [];
      if (!appId) missing.push("ZALOPAY_APP_ID");
      if (!key1) missing.push("ZALOPAY_KEY1");
      if (!key2) missing.push("ZALOPAY_KEY2");
      console.warn(`ZaloPay is not fully configured. Missing: ${missing.join(", ")}`);
    }
  }

  async createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
    if (!this.zalopay) {
      throw new Error(`ZaloPay is not configured. Please check environment variables: ZALOPAY_APP_ID, ZALOPAY_KEY1, ZALOPAY_KEY2.`);
    }
    return this.zalopay.createOrder(input);
  }

  async verifyWebhook(input: VerifyWebhookInput): Promise<VerifyWebhookResult> {
    if (!this.zalopay) {
      throw new Error(`ZaloPay is not configured. Please check environment variables: ZALOPAY_APP_ID, ZALOPAY_KEY1, ZALOPAY_KEY2.`);
    }
    return this.zalopay.verifyWebhook(input);
  }
}
