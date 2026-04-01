/**
 * Groq AI: Suggest priority + solutions for a maintenance ticket.
 * Output JSON like:
 * { "priority": "low|medium|high", "solutions": ["..",".."] }
 */
export async function suggestPriorityAndSolutions({ title, description, type }){
  const apiKey = process.env.GROQ_API_KEY;
  if(!apiKey) throw new Error("GROQ_API_KEY missing in .env");

  const model = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

  const prompt = `You are an expert maintenance technician.
Given the service request below, decide ticket priority and recommend possible solutions.

Return JSON only:
{
  "priority": "low|medium|high",
  "solutions": ["solution1", "solution2", "solution3", "solution4"]
}

Ticket Type: ${type}
Title: ${title}
Description: ${description}`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: "You return strict JSON only." },
        { role: "user", content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 250
    })
  });

  const data = await response.json();
  if(!response.ok){
    const msg = data?.error?.message || "Groq API error";
    throw new Error(msg);
  }

  const text = data?.choices?.[0]?.message?.content?.trim() || "{}";

  try{
    const cleaned = text.replace(/```json|```/g, "").trim();
    const obj = JSON.parse(cleaned);
    const priority = String(obj.priority || "medium").toLowerCase();
    const solutions = Array.isArray(obj.solutions) ? obj.solutions.map(x=>String(x)).slice(0,6) : [];

    return {
      priority: ["low","medium","high"].includes(priority) ? priority : "medium",
      solutions
    };
  }catch{
    return { priority: "medium", solutions: [] };
  }
}
