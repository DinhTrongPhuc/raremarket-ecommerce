import { Router } from "express";
import { paymentController } from "../controllers/PaymentController.js";
import { authenticateToken } from "../middleware/index.js";

const router = Router();

router.post("/:provider", authenticateToken, (req, res) =>
  paymentController.createPayment(req, res),
);
router.post("/:provider/notify", (req, res) =>
  paymentController.handleNotify(req, res),
);

export default router;
