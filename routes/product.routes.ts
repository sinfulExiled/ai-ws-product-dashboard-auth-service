import { Router } from "express";
import { authenticate, authorize, AuthRequest } from "../middleware/auth";
import * as productService from "../services/productService";

const router = Router();

router.use(authenticate);

router.get("/", async (req: AuthRequest, res) => {
  const products = await productService.list(req.user!);
  res.json(products);
});

router.post("/", async (req: AuthRequest, res) => {
  const product = await productService.create(req.user!.sub, req.body);
  res.json(product);
});

router.put("/:id", async (req: AuthRequest, res) => {
  const product = await productService.update(req.user!, req.params.id, req.body);
  res.json(product);
});

router.delete("/:id", authorize(["admin"]), async (req: AuthRequest, res) => {
  await productService.remove(req.params.id);
  res.json({ success: true });
});

export default router;
