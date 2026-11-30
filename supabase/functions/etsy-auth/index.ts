// One-time Etsy connection. Christina opens .../functions/v1/etsy-auth?start=1, approves on Etsy,
// and Etsy sends her back here with a code we swap for tokens (stored in public.etsy_auth, service role only).
// Secrets: ETSY_KEYSTRING, ETSY_SHARED_SECRET (Christina pastes these in the Supabase dashboard).
import { createClient } from "jsr:@supabase/supabase-js@2";

const SELF = "https://hanqpldjcegadyrrxzvw.supabase.co/functions/v1/etsy-auth";
const b64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const page = (msg: string, ok = true) => new Response(
  `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="font-family:system-ui;max-width:520px;margin:60px auto;padding:0 20px;color:#3b2430"><h2>${ok ? "All connected" : "Not connected yet"}</h2><p>${msg}</p></body>`,
  { headers: { "content-type": "text/html; charset=utf-8" } });

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const KEY = Deno.env.get("ETSY_KEYSTRING") ?? "";
  if (!KEY) return page("The Etsy keystring hasn't been added to Supabase yet.", false);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  if (url.searchParams.get("start")) {
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
    const state = b64url(crypto.getRandomValues(new Uint8Array(16)));
    await sb.from("etsy_auth").upsert({ id: 1, state, verifier, updated_at: new Date().toISOString() });
    const q = new URLSearchParams({ response_type: "code", client_id: KEY, redirect_uri: SELF, scope: "transactions_r shops_r", state, code_challenge: challenge, code_challenge_method: "S256" });
    return Response.redirect("https://www.etsy.com/oauth/connect?" + q.toString(), 302);
  }

  const code = url.searchParams.get("code"), state = url.searchParams.get("state");
  if (!code) return page("Open this link with ?start=1 on the end to connect your Etsy shop.", false);
  const { data: row } = await sb.from("etsy_auth").select("*").eq("id", 1).maybeSingle();
  if (!row || row.state !== state) return page("That link has expired. Start again with ?start=1.", false);
  const r = await fetch("https://api.etsy.com/v3/public/oauth/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", client_id: KEY, redirect_uri: SELF, code, code_verifier: row.verifier }),
  });
  const t = await r.json();
  if (!r.ok || !t.access_token) return page("Etsy said no: " + (t.error_description || t.error || r.status), false);
  await sb.from("etsy_auth").upsert({ id: 1, state: null, verifier: null, access_token: t.access_token, refresh_token: t.refresh_token, expires_at: new Date(Date.now() + (t.expires_in - 60) * 1000).toISOString(), updated_at: new Date().toISOString() });
  return page("Your Etsy shop is connected. Etsy buyers can now claim their planner codes. You can close this page.");
});
