import { Router } from "express";
import { MiscController } from "../controllers";

const miscCtrl = new MiscController();

const router = Router();

router.get("/health", miscCtrl.checkHealth);

export const miscRouter = router;
