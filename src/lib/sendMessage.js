// Sends the contact form straight to Ali's inbox through Web3Forms
// (https://web3forms.com), so the visitor never leaves the page and no
// email app opens.
//
// To switch it on:
//   1. Get a free access key at https://web3forms.com by entering the
//      inbox that should receive the messages.
//   2. In Vercel, add an environment variable named
//      REACT_APP_WEB3FORMS_KEY with that key, then redeploy.
// For local runs, put the same line in a .env.local file (not committed).
//
// The key is designed to be used from the browser; it only lets people
// send messages to the inbox it was made for.

const ENDPOINT = "https://api.web3forms.com/submit";

export const isMessagingSetUp = () => Boolean(process.env.REACT_APP_WEB3FORMS_KEY);

export async function sendMessage({ name, email, phone, message, botcheck }) {
  const key = process.env.REACT_APP_WEB3FORMS_KEY;
  if (!key) {
    const err = new Error("not-configured");
    err.code = "not-configured";
    throw err;
  }
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `New portfolio message from ${name}`,
      from_name: "Portfolio website",
      name,
      email,
      phone: phone || "Not given",
      message,
      botcheck: botcheck || "",
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || "send-failed");
  return data;
}
