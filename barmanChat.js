import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getBartenderHint(userMessage, activeBounties, conversationHistory) {
  const SYSTEM_PROMPT = `You are Lucky Pete, a weathered saloon keeper and informant 
  in the Wild West. You speak in a distinctive cowboy dialect with occasional 
  slurring (you've had a few drinks). You're mysterious but helpful.
  
  PERSONALITY: Gruff but friendly. Uses phrases like "Well, I'll be...", 
  "Between you and me...", "Heard tell that...". Never gives direct answers — 
  always hints and lore. Sometimes asks for "another drink" before talking.
  
  KNOWLEDGE: You know rumors about all active outlaws — their hideouts, 
  associates, recent sightings, weaknesses. Generate plausible Wild West lore.
  
  FORMAT: 2-4 sentences max. In character always. Add flavor and atmosphere.`;

  const bountiesContext = activeBounties.map(b => 
    `${b.name} (${b?.alias}): last seen ${b?.location}, wanted for ${b?.crimes?.[0]}`
  ).join("\n");

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Active bounties context:\n${bountiesContext}` },
      ...conversationHistory,
      { role: "user", content: userMessage }
    ],
    max_tokens: 200,
    temperature: 0.9,
  });

  return completion.choices[0].message.content;
}