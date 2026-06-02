import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    }});
  }

  // Expecting { code: "...", redirectUri: "..." } from the client after OAuth redirect
  const { code, redirectUri } = await req.json();

  const clientId = Deno.env.get("LINKEDIN_CLIENT_ID");
  const clientSecret = Deno.env.get("LINKEDIN_CLIENT_SECRET");

  if (!clientId || !clientSecret) {
    return new Response(JSON.stringify({ error: "Missing LinkedIn credentials" }), { status: 500, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } });
  }

  // 1. Exchange code for access token
  const tokenParams = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
  });

  const tokenRes = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: tokenParams,
  });

  if (!tokenRes.ok) {
    const err = await tokenRes.text();
    return new Response(JSON.stringify({ error: "Failed to exchange token", details: err }), { status: 400, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } });
  }

  const tokenData = await tokenRes.json();
  const { access_token, expires_in, refresh_token, refresh_token_expires_in } = tokenData;

  // 2. Get user info to get the member URN
  const userRes = await fetch("https://api.linkedin.com/v2/userinfo", {
    headers: { "Authorization": `Bearer ${access_token}` },
  });

  if (!userRes.ok) {
    const err = await userRes.text();
    return new Response(JSON.stringify({ error: "Failed to fetch user info", details: err }), { status: 400, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } });
  }

  const userData = await userRes.json();
  const memberUrn = `urn:li:person:${userData.sub}`;
  const displayName = userData.name || userData.given_name;

  // TODO: In a real environment, you would:
  // 1. Create a Supabase client using auth header from req.
  // 2. Store the tokens securely in Supabase Vault and get a vault_secret_id.
  // 3. Insert a record into linkedin_accounts with member_urn, display_name, and vault_secret_id.
  // For the sake of this MVP skeleton, we return the data to be handled or assume it's stored.

  return new Response(JSON.stringify({ 
    success: true, 
    memberUrn, 
    displayName,
    message: "Tokens should be stored in Vault server-side."
  }), {
    headers: { "Content-Type": "application/json", 'Access-Control-Allow-Origin': '*' },
  });
});
