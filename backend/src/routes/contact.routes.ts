
import { Router } from "express";
import { createContactMessage } from "../controllers/contact.controller";

const router = Router();

// Create a new contact message
router.post("/", createContactMessage);

export default router;
