// Pure helpers for the quote form, kept free of React so they can be tested with `npm test`.

export const REQUIRED_FIELDS = ["name", "email", "phone", "service", "message"];

export function validateEnquiry(data) {
  const missing = REQUIRED_FIELDS.filter((field) => !String(data?.[field] ?? "").trim());
  return { valid: missing.length === 0, missing };
}

export function whatsappText(data) {
  return [
    "Hello ElectroMech, I would like to request a quote.",
    `Name: ${data.name || ""}`,
    `Service: ${data.service || ""}`,
    `Phone: ${data.phone || ""}`,
    `Email: ${data.email || ""}`,
    `Requirement: ${data.message || ""}`,
  ].join("\n");
}

// Returns { ok: true } or { ok: false, reason }. `fetchImpl` is injectable for tests.
export async function sendEnquiry(data, { endpoint, accessKey = "", fetchImpl = globalThis.fetch }) {
  const { valid } = validateEnquiry(data);
  if (!valid) return { ok: false, reason: "invalid" };
  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...(accessKey ? { access_key: accessKey } : {}),
        subject: `Quote request: ${data.service}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: data.service,
        message: data.message,
      }),
    });
    if (!response.ok) return { ok: false, reason: "http" };
    return { ok: true };
  } catch {
    return { ok: false, reason: "network" };
  }
}
