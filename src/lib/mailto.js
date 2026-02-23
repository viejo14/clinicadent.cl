export function buildMailtoUrl({ to, subject, body }) {
  const params = new URLSearchParams({
    subject,
    body,
  })

  return `mailto:${to}?${params.toString()}`
}
