import { Router } from "express";
import { profilesController } from "./profile.controller";

const router = Router();

router.post("/", profilesController.createProfile,)

export const profileRouter = router;
