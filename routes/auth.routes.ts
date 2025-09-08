import { Router } from "express";
import * as authService from "../services/authService";

const router = Router();

router.post("/register", async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await authService.register(email, password, role);
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const data = await authService.login(email, password);
    res.json(data);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/refresh", (req, res) => {
  const { refreshToken } = req.body;
  try {
    const tokens = authService.refreshToken(refreshToken);
    res.json(tokens);
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
});


export default router;
