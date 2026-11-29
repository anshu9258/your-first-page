// Sends the site owner a WhatsApp message when a lead comes in.
//
// Two providers are supported; whichever is configured in the environment is used.
// If neither is configured this does nothing, and it NEVER throws, so a WhatsApp
// problem can't stop a lead from being saved or emailed.
//
//  1. Meta WhatsApp Cloud API (official, needs an approved message template)
//     WHATSAPP_CLOUD_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_NOTIFY_TO, WHATSAPP_TEMPLATE_NAME
//  2. CallMeBot (free, simplest for messaging your own number)
//     CALLMEBOT_PHONE, CALLMEBOT_API_KEY

export interface LeadNotification {
  name: string;
  email: string;
  phone: string;
  message: string;
  source?: string;
}

const TIMEOUT_MS = 8000;

/** WhatsApp template parameters can't contain newlines/tabs or long runs of spaces. */
function oneLine(value: string, max: number): string {
  const flat = value.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

function buildText(lead: LeadNotification): string {
  return [
    "New website enquiry",
    `Name: ${oneLine(lead.name, 80)}`,
    `Phone: ${oneLine(lead.phone, 30)}`,
    `Email: ${oneLine(lead.email, 100)}`,
    `Source: ${oneLine(lead.source ?? "unknown", 40)}`,
    `Message: ${oneLine(lead.message, 500)}`,
  ].join("\n");
}

async function sendViaCloudApi(lead: LeadNotification): Promise<void> {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_NOTIFY_TO;
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  if (!token || !phoneNumberId || !to || !template) return;

  // The template must have exactly these 5 body variables, in this order:
  // {{1}} name  {{2}} phone  {{3}} email  {{4}} source  {{5}} message
  const params = [
    oneLine(lead.name, 80),
    oneLine(lead.phone, 30),
    oneLine(lead.email, 100),
    oneLine(lead.source ?? "unknown", 40),
    oneLine(lead.message, 500),
  ];

  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: template,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANG ?? "en" },
        components: [
          { type: "body", parameters: params.map((text) => ({ type: "text", text })) },
        ],
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!res.ok) throw new Error(`Cloud API ${res.status}: ${await res.text()}`);
}

async function sendViaCallMeBot(lead: LeadNotification): Promise<void> {
  const phone = process.env.CALLMEBOT_PHONE;
  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!phone || !apiKey) return;

  const url = new URL("https://api.callmebot.com/whatsapp.php");
  url.searchParams.set("phone", phone);
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("text", buildText(lead));

  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`CallMeBot ${res.status}: ${await res.text()}`);
}

export async function notifyLeadOnWhatsApp(lead: LeadNotification): Promise<void> {
  try {
    if (process.env.WHATSAPP_CLOUD_TOKEN) {
      await sendViaCloudApi(lead);
    } else if (process.env.CALLMEBOT_API_KEY) {
      await sendViaCallMeBot(lead);
    }
  } catch (error) {
    // Log only; never fail the request over a notification.
    console.error("WhatsApp notification failed:", error);
  }
}
