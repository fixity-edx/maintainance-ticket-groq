import { body } from "express-validator";

export const createTicketRules = [
  body("title").trim().isLength({ min: 3 }).withMessage("Title required"),
  body("description").trim().isLength({ min: 10 }).withMessage("Description min 10 chars"),
  body("type").trim().isLength({ min: 2 }).withMessage("Type required"),
];

export const statusRules = [
  body("status").isIn(["open","closed"]).withMessage("Invalid status"),
];

export const notesRules = [
  body("techNotes").optional().trim(),
];
