import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    }});
  }

  const { ideaText, voice } = await req.json();
  const apiKey = Deno.env.get("GEMINI_API_KEY");
  
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "Missing GEMINI_API_KEY" }), { status: 500, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const ask = async (prompt: string) => {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    const data = await r.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  };

  const research = await ask(
    `You are a content strategist. Voice: ${voice}\n` +
    `Source idea: ${ideaText}\n` +
    `Return: core theme, the pain point, the angle, and 3 hook options.`
  );

  const draft = await ask(
    `Using this analysis:\n${research}\n\n` +
    `Write ONE LinkedIn post in Markdown following Hook -> Story -> Insight -> CTA. ` +
    `Hook 10-50 words. Short paragraphs. One question as CTA. No hashtags spam, no fluff. ` +
    `Use **bold** only for the hook or one subheading.`
  );

  const critiqued = await ask(
    `Review this draft against: strong hook, under 3000 chars, scannable whitespace, ` +
    `single clear CTA, zero fluff. If it passes, return it unchanged. ` +
    `Otherwise return an improved version only.\n\nDRAFT:\n${draft}`
  );

  return new Response(JSON.stringify({ markdown: critiqued }), {
    headers: { "Content-Type": "application/json", 'Access-Control-Allow-Origin': '*' },
  });
});
