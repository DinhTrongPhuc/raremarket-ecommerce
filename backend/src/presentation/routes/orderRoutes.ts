import { Router } from "express";
import { orderController } from "@presentation/controllers/OrderController";
import { authenticateToken } from "@presentation/middleware";

const router = Router();

// All order routes require authentication
router.use(authenticateToken);

router.post("/", (req, res) => orderController.createOrder(req, res));
router.get("/user/my-orders", (req, res) =>
  orderController.getUserOrders(req, res),
);
router.get("/:id", (req, res) => orderController.getOrder(req, res));
router.put("/:id", (req, res) => orderController.updateOrder(req, res));
router.put("/:id/cancel", (req, res) => orderController.cancelOrder(req, res));

export default router;
