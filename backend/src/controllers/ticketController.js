import Ticket from "../models/Ticket.js";
import { suggestPriorityAndSolutions } from "../services/groqService.js";
import { sendEmail } from "../services/resendService.js";

export async function listTickets(req, res, next){
  try{
    const filter = (req.user.role === "user") ? { createdBy: req.user._id } : {};
    const items = await Ticket.find(filter).populate("createdBy", "name email role").sort({ createdAt: -1 });
    res.json(items);
  }catch(err){ next(err); }
}

export async function createTicket(req, res, next){
  try{
    const { title, description, type } = req.body;

    // Groq AI suggestion auto on creation (best UX)
    const ai = await suggestPriorityAndSolutions({ title, description, type });

    const item = await Ticket.create({
      title, description, type,
      aiPriority: ai.priority,
      aiSolutions: ai.solutions,
      createdBy: req.user._id
    });

    await sendEmail({
      to: process.env.ADMIN_EMAIL || "delivered@resend.dev",
      subject: "New Maintenance Ticket",
      html: `<p><b>${title}</b> (${type})</p><p>${description}</p>`
    }).catch(() => {});

    res.status(201).json(item);
  }catch(err){ next(err); }
}

export async function updateStatus(req, res, next){
  try{
    const { id } = req.params;
    const { status } = req.body;

    const item = await Ticket.findById(id).populate("createdBy", "email name");
    if(!item){ res.status(404); throw new Error("Ticket not found"); }

    item.status = status;
    await item.save();

    await sendEmail({
      to: item.createdBy.email,
      subject: "Ticket Status Updated",
      html: `<p>Hello ${item.createdBy.name},</p><p>Your ticket <b>${item.title}</b> is updated to <b>${status}</b>.</p>`
    }).catch(() => {});

    res.json(item);
  }catch(err){ next(err); }
}

export async function updateNotes(req, res, next){
  try{
    const { id } = req.params;
    const { techNotes } = req.body;

    const item = await Ticket.findById(id);
    if(!item){ res.status(404); throw new Error("Ticket not found"); }

    item.techNotes = techNotes || "";
    await item.save();

    res.json(item);
  }catch(err){ next(err); }
}

export async function deleteTicket(req, res, next){
  try{
    const { id } = req.params;
    const item = await Ticket.findByIdAndDelete(id);
    if(!item){ res.status(404); throw new Error("Ticket not found"); }
    res.json({ message: "Deleted" });
  }catch(err){ next(err); }
}

export async function aiSuggest(req, res, next){
  try{
    const { id } = req.params;

    const item = await Ticket.findById(id);
    if(!item){ res.status(404); throw new Error("Ticket not found"); }

    const ai = await suggestPriorityAndSolutions({
      title: item.title,
      description: item.description,
      type: item.type
    });

    item.aiPriority = ai.priority;
    item.aiSolutions = ai.solutions;
    await item.save();

    res.json({ message: "AI updated", ai });
  }catch(err){ next(err); }
}
