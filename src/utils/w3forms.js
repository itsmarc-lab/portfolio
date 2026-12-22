export class FormUnavailableError extends Error {}

export async function submitW3Form(type, fields) {
  const controller = new AbortController();
  // Abort stalled requests so the form can offer a retry instead of sending indefinitely.
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`/api/forms/${type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      signal: controller.signal,
      body: JSON.stringify(fields),
    });
    if (response.status === 503) throw new FormUnavailableError("Form service is unavailable.");
    if (!response.ok) throw new Error(`Form service returned HTTP ${response.status}.`);
    const result = await response.json();
    if (result.success !== true) throw new Error("Form service did not accept the submission.");
  } finally {
    clearTimeout(timer);
  }
}
