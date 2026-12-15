export interface EarlyAccessInput {
  name: string;
  email: string;
  phone: string;
  city: string;
  role: string;
  device: string;
  message: string;
}

type Env = { env: Record<string, string | undefined> };
const env = (import.meta as unknown as Env).env;

/**
 * Saves a sign-up. If VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set (see README), it inserts a row into the
 * `early_access` table. Without them it only simulates a short delay so the form can be previewed.
 * Returns "duplicate" when the email is already on the list.
 */
export async function submitEarlyAccess(d: EarlyAccessInput): Promise<"ok" | "duplicate"> {
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) {
    await new Promise((r) => setTimeout(r, 900));
    return "ok";
  }
  const res = await fetch(`${url}/rest/v1/early_access`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ ...d, email: d.email.trim().toLowerCase() }),
  });
  if (res.status === 409) return "duplicate";
  if (!res.ok) throw new Error("Could not save your details. Please try again.");
  return "ok";
}
