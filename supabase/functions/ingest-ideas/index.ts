import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  // Expected to run on a cron schedule to ingest ideas.
  
  try {
    // Example: Fetch top stories from Hacker News
    const hnRes = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json");
    const topIds = await hnRes.json();
    
    const storiesToFetch = topIds.slice(0, 5); // Just grab top 5 for demo
    const stories = [];
    
    for (const id of storiesToFetch) {
      const itemRes = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
      const item = await itemRes.json();
      if (item && item.title) {
        stories.push({
          source: 'hn',
          title: item.title,
          url: item.url,
          raw_text: item.title, // For HN, title is often the main context
        });
      }
    }
    
    // TODO: Insert these into the 'ideas' table in Supabase.
    // For demo purposes, we just return them.

    return new Response(JSON.stringify({ ingested: stories }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
