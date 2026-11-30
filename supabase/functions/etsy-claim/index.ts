// Etsy buyers claim their 2027 Online Planner access code at app.liveloveplanners.com/etsy.
// They enter their Etsy order number and email. We check the order on Etsy (must include the Online Planner),
// work out one code per planner bought, save them in access_codes and show them.
// Secrets: ETSY_KEYSTRING, ETSY_SHARED_SECRET. Tokens live in public.etsy_auth (see etsy-auth).
import { createClient } from "jsr:@supabase/supabase-js@2";

const YEAR = 2027;
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization, apikey", "access-control-allow-methods": "POST, OPTIONS" };
const out = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "content-type": "application/json" } });
const enc = new TextEncoder();

async function hmacHex(secret: string, msg: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(msg))), (b) => b.toString(16).padStart(2, "0")).join("");
}
async function etsyCode(secret: string, receipt: string, n: number) {
  const h = (await hmacHex(secret, `etsy-${receipt}-${n}`)).toUpperCase();
  return `LLP27-${h.slice(0, 4)}-${h.slice(4, 8)}-${h.slice(8, 12)}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return out({ error: "Use POST" }, 405);
  const KEY = Deno.env.get("ETSY_KEYSTRING") ?? "", SECRET = Deno.env.get("ETSY_SHARED_SECRET") ?? "";
  if (!KEY || !SECRET) return out({ error: "setup", message: "Etsy claims aren't switched on yet. Please message me on Etsy and I'll send your code." }, 503);

  let body: any = {}; try { body = await req.json(); } catch { /* empty */ }
  const receipt = String(body.order ?? "").replace(/\D/g, "");
  const email = String(body.email ?? "").trim().toLowerCase();
  if (receipt.length < 6 || !/^\S+@\S+\.\S+$/.test(email)) return out({ error: "input", message: "Please check your order number and email." }, 400);

  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: auth } = await sb.from("etsy_auth").select("*").eq("id", 1).maybeSingle();
  if (!auth?.refresh_token) return out({ error: "setup", message: "Etsy claims aren't switched on yet. Please message me on Etsy and I'll send your code." }, 503);

  let token = auth.access_token as string;
  if (!token || new Date(auth.expires_at).getTime() < Date.now()) {
    const r = await fetch("https://api.etsy.com/v3/public/oauth/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "refresh_token", client_id: KEY, refresh_token: auth.refresh_token }) });
    const t = await r.json();
    if (!r.ok || !t.access_token) return out({ error: "etsy", message: "I couldn't reach Etsy just now. Please try again in a minute, or message me on Etsy." }, 502);
    token = t.access_token;
    await sb.from("etsy_auth").update({ access_token: t.access_token, refresh_token: t.refresh_token, expires_at: new Date(Date.now() + (t.expires_in - 60) * 1000).toISOString(), updated_at: new Date().toISOString() }).eq("id", 1);
  }
  const H = { "x-api-key": `${KEY}:${SECRET}`, authorization: `Bearer ${token}` };

  let shop = auth.shop_id as number | null;
  if (!shop) {
    const uid = token.split(".")[0];
    const r = await fetch(`https://openapi.etsy.com/v3/application/users/${uid}/shops`, { headers: H });
    const j = await r.json();
    shop = j?.shop_id ?? j?.results?.[0]?.shop_id ?? null;
    if (!shop) return out({ error: "etsy", message: "I couldn't reach Etsy just now. Please message me on Etsy." }, 502);
    await sb.from("etsy_auth").update({ shop_id: shop }).eq("id", 1);
  }

  const rr = await fetch(`https://openapi.etsy.com/v3/application/shops/${shop}/receipts/${receipt}`, { headers: H });
  if (rr.status === 404 || rr.status === 400) return out({ error: "notfound", message: "I couldn't find that order. Check the order number in your Etsy purchase (Your account, Purchases)." }, 404);
  if (!rr.ok) return out({ error: "etsy", message: "I couldn't reach Etsy just now. Please try again in a minute." }, 502);
  const rec = await rr.json();
  if (rec.is_paid === false) return out({ error: "unpaid", message: "This order isn't marked as paid yet. Try again once Etsy confirms your payment." }, 409);
  const qty = (rec.transactions ?? []).filter((t: any) => /online planner/i.test(String(t.title ?? ""))).reduce((a: number, t: any) => a + (Number(t.quantity) || 1), 0);
  if (!qty) return out({ error: "noplanner", message: "That order doesn't include the 2027 Online Planner." }, 404);

  const buyer = String(rec.buyer_email ?? "").trim().toLowerCase();
  const ref = "etsy:" + receipt;
  const { data: prev } = await sb.from("access_codes").select("code,email").eq("shopify_order_id", ref);
  const known = buyer || (prev?.[0]?.email ?? "").toLowerCase();
  if (known && known !== email) return out({ error: "email", message: "That email doesn't match this order. Use the email on your Etsy account, or message me on Etsy." }, 403);

  const codes: string[] = [];
  for (let n = 1; n <= qty; n++) codes.push(await etsyCode(SECRET, receipt, n));
  const { error } = await sb.from("access_codes").upsert(codes.map((code) => ({ code, year: YEAR, shopify_order_id: ref, email })), { onConflict: "code", ignoreDuplicates: true });
  if (error) return out({ error: "db", message: "Something went wrong saving your code. Please message me on Etsy." }, 500);
  return out({ codes, email });
});
