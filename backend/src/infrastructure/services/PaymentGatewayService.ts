import type {
  CreateOrderInput,
  VerifyWebhookInput,
  CreateOrderResult,
  VerifyWebhookResult,
} from "@vn-payment/core";
import { MomoService } from "./../../infrastructure/services/MomoService";
import { ZaloPayService } from "./../../infrastructure/services/ZaloPayService";

export type PaymentProvider = "momo" | "zalopay";

export class PaymentGatewayService {
  private readonly momoService = new MomoService();
  private readonly zalopayService = new ZaloPayService();

  private getService(provider: PaymentProvider) {
    if (provider === "momo") {
      return this.momoService;
    }

    return this.zalopayService;
  }

  async createOrder(
    provider: PaymentProvider,
    input: CreateOrderInput,
  ): Promise<CreateOrderResult> {
    return this.getService(provider).createOrder(input);
  }

  async verifyWebhook(
    provider: PaymentProvider,
    input: VerifyWebhookInput,
  ): Promise<VerifyWebhookResult> {
    return this.getService(provider).verifyWebhook(input);
  }
}
