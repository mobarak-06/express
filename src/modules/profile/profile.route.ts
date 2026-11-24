import { Router } from "express";
import { profilesController } from "./profile.controller";

const router = Router();

router.post("/", profilesController.createProfile,)
router.get("/", profilesController.getAllProfiles,)


export const profileRouter = router;
