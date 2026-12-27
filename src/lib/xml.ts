const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};
export const escapeXml = (text: string) =>
  text.replace(/[&<>"']/g, (char) => entities[char]);

export function xmlResponse(body: string, type = 'application/xml') {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n${body.trim()}\n`,
    {
      headers: { 'Content-Type': `${type}; charset=utf-8` },
    },
  );
}
