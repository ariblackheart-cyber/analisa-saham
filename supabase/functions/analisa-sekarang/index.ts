// Edge Function: jalankan analisa satu saham sekarang (dipanggil dashboard saat saham baru dipantau).
// Memicu workflow GitHub "analisa-harian.yml" dengan input kode. Hanya untuk pemilik dashboard.
// Secret yang dibutuhkan: GH_DISPATCH_TOKEN (fine-grained token GitHub, repo analisa-saham, Actions: Read and write).
import { createClient } from "npm:@supabase/supabase-js@2";

const REPO = "ariblackheart-cyber/analisa-saham";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Gunakan POST" }, 405);

  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
  });
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return json({ error: "Belum masuk" }, 401);
  const { data: pemilik } = await sb.from("saham_pemilik").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!pemilik) return json({ error: "Akun ini tidak punya akses" }, 403);

  const { kode } = await req.json().catch(() => ({}));
  const daftar = String(kode ?? "").toUpperCase().split(/[\s,]+/).filter(Boolean);
  if (!daftar.length || daftar.length > 10 || daftar.some((k) => !/^[A-Z]{2,6}$/.test(k))) {
    return json({ error: "Kode saham tidak valid" }, 400);
  }

  const token = Deno.env.get("GH_DISPATCH_TOKEN");
  if (!token) return json({ error: "GH_DISPATCH_TOKEN belum diatur di Supabase" }, 503);
  const r = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/analisa-harian.yml/dispatches`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "User-Agent": "analisa-saham" },
    body: JSON.stringify({ ref: "main", inputs: { kode: daftar.join(" ") } }),
  });
  if (!r.ok) return json({ error: `GitHub menolak (${r.status}): ${await r.text()}` }, 502);
  return json({ ok: true, kode: daftar });
});
