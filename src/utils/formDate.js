// Format the submission time only when a form is sent, not on every keystroke.
export function formDate(date) {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const formatted = date.toLocaleString([], { dateStyle: "full", timeStyle: "long" });
  return formatted + (timeZone ? ` (${timeZone})` : "");
}
