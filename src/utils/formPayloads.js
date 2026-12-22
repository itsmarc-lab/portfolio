// W3Forms sorts notification fields alphabetically; email stays unnumbered for Reply-to.
export function contactPayload({ dateTime, email, subject, name, message }) {
  return {
    "01 Date and Time": dateTime,
    "02 Name": name,
    "03 Message": message,
    email,
    subject,
  };
}

export function bugReportPayload({ dateTime, title, description, page, email, subject }) {
  return {
    "01 Date and Time": dateTime,
    "02 Title": title,
    "03 Description": description,
    email: email || undefined,
    subject,
    "Page": page,
  };
}
