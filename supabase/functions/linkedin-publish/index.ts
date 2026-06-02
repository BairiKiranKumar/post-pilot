import { serve } from "https://deno.land/std/http/server.ts";

const offset = (ch: string, lowerBase: number, upperBase: number): string => {
  const c = ch.codePointAt(0)!;
  if (c >= 0x61 && c <= 0x7a) return String.fromCodePoint(lowerBase + (c - 0x61));
  if (c >= 0x41 && c <= 0x5a) return String.fromCodePoint(upperBase + (c - 0x41));
  return ch;
};

const toBold = (s: string) => [...s].map(c => offset(c, 0x1D5EE, 0x1D5D4)).join("");
const toItalic = (s: string) => [...s].map(c => offset(c, 0x1D622, 0x1D608)).join("");
const toMono = (s: string) => [...s].map(c => offset(c, 0x1D68A, 0x1D670)).join("");

export function formatForLinkedIn(md: string): string {
  return md
    .replace(/\*\*\*(.+?)\*\*\*/g, (_, t) => toBold(toItalic(t)))
    .replace(/\*\*(.+?)\*\*/g, (_, t) => toBold(t))
    .replace(/\*(.+?)\*/g, (_, t) => toItalic(t))
    .replace(/`(.+?)`/g, (_, t) => toMono(t));
}

serve(async (req) => {
  // This function is expected to be called by Supabase Cron via pg_net
  // or manually for testing.
  
  // TODO: Implement publishing logic
  // 1. Query Supabase scheduled_posts where status='scheduled' and scheduled_for <= now()
  // 2. Loop over posts:
  //    a. Get the associated user's linkedin_accounts record.
  //    b. Read vault_secret_id and decrypt the access token from Supabase Vault.
  //    c. Format the markdown: formatForLinkedIn(post.markdown_body) or use unicode_body.
  //    d. Call LinkedIn /rest/posts API
  //    e. Update scheduled_posts with status 'published' or 'failed' and linkedin_urn.
  
  return new Response(JSON.stringify({ message: "Publishing job executed." }), {
    headers: { "Content-Type": "application/json" },
  });
});
