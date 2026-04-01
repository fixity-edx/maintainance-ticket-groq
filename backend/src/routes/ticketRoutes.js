import { Router } from "express";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { createTicketRules, statusRules, notesRules } from "../validators/ticketValidators.js";
import {
  listTickets, createTicket, updateStatus, updateNotes, deleteTicket, aiSuggest
} from "../controllers/ticketController.js";

const router = Router();

router.get("/", protect, listTickets);
router.post("/", protect, requireRole("user"), createTicketRules, validate, createTicket);

// technician/admin actions
router.put("/:id/status", protect, requireRole("technician","admin"), statusRules, validate, updateStatus);
router.put("/:id/notes", protect, requireRole("technician","admin"), notesRules, validate, updateNotes);
router.delete("/:id", protect, requireRole("technician","admin"), deleteTicket);
router.post("/:id/ai-suggest", protect, requireRole("technician","admin"), aiSuggest);

export default router;
