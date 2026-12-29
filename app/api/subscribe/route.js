import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
export async function POST(request) {
  const data = await request.json().catch(() => null);
  const email =
    typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
  if (
    email.length > 254 ||
    !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
    email.split("@").length !== 2
  )
    return new Response(null, { status: 400 });
  const id = createHash("sha256").update(email).digest("hex");
  await mkdir(".subscriptions", { recursive: true, mode: 0o700 });
  try {
    await writeFile(
      ".subscriptions/" + id + ".json",
      JSON.stringify({ email, createdAt: new Date() }),
      { flag: "wx", mode: 0o600 },
    );
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
  return new Response(null, { status: 204 });
}
