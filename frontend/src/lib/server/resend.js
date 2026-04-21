const resendEndpoint = 'https://api.resend.com/emails';

export async function sendResendEmail({ apiKey, from, to, subject, html, text }) {
  const response = await fetch(resendEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend request failed: ${response.status} ${details}`);
  }

  return response.json();
}
