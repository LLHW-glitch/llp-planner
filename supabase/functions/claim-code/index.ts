// New buyers: email + access code + new password -> account created and planner unlocked, no sign-in email needed.
// The access code is the proof of purchase (it only ever went to the buyer's order email), so it replaces the emailed link.
// People who already have an account are told to sign in with their password and enter the code there instead.
// Uses the built-in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY; no extra secrets.
import { createClient } from "jsr:@supabase/supabase-js@2";

const ALLOW = ["https://app.liveloveplanners.com", "http://localhost:8765"];
const cors = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && ALLOW.includes(origin) ? origin : ALLOW[0],
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});

Deno.serve(async (req) => {
  const h = cors(req.headers.get("Origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const reply = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), { status, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return reply(405, { error: "Use POST" });

  let email = "", code = "", password = "";
  try {
    const b = await req.json();
    email = String(b.email ?? "").trim().toLowerCase();
    code = String(b.code ?? "").trim().toUpperCase().replace(/\s+/g, "");
    password = String(b.password ?? "");
  } catch { return reply(400, { error: "Something went wrong. Please try again." }); }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return reply(400, { error: "Please check your email address." });
  if (/^LLP27[0-9A-F]{12}$/.test(code)) code = `LLP27-${code.slice(5, 9)}-${code.slice(9, 13)}-${code.slice(13, 17)}`;
  if (!/^LLP27-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(code)) return reply(400, { error: "That code doesn't look right. It looks like LLP27-XXXX-XXXX-XXXX." });
  if (password.length < 8) return reply(400, { error: "Please choose a password with at least 8 characters." });

  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

  const { data: c, error: ce } = await sb.from("access_codes").select("code, year, redeemed_by").eq("code", code).maybeSingle();
  if (ce) return reply(500, { error: "Something went wrong. Please try again." });
  if (!c) return reply(404, { error: "We couldn't find that code. Copy it from your order email and try again." });
  if (c.redeemed_by) return reply(409, { error: "That code has already been used. If it's yours, sign in with your password.", signin: true });

  const { data: made, error: ue } = await sb.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { pw_set: true } });
  if (ue || !made?.user) {
    if (/already|registered|exists/i.test(ue?.message ?? "")) {
      return reply(409, { error: "You already have an account with this email. Sign in with your password, then pop in your code.", signin: true });
    }
    return reply(500, { error: "We couldn't create your account. Please try again." });
  }
  const uid = made.user.id;

  // claim the code only if it is still free, so two people can never use the same code
  const { data: took, error: te } = await sb.from("access_codes")
    .update({ redeemed_by: uid, redeemed_at: new Date().toISOString() })
    .eq("code", code).is("redeemed_by", null).select("code");
  if (te || !took?.length) {
    await sb.auth.admin.deleteUser(uid);
    return reply(409, { error: "That code has just been used. If it's yours, sign in with your password.", signin: true });
  }
  const { error: ee } = await sb.from("entitlements").upsert({ user_id: uid, year: c.year, source_code: code }, { onConflict: "user_id,year", ignoreDuplicates: true });
  if (ee) return reply(500, { error: "Your account is made but we couldn't unlock it. Sign in and enter your code again." });

  return reply(200, { ok: true });
});
