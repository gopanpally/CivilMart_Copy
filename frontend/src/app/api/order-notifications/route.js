import { buildAdminOrderEmail, buildCustomerOrderEmail } from '@/lib/orderNotificationTemplates';
import { sendResendEmail } from '@/lib/server/resend';

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_NOTIFICATION_FROM;
  const adminEmail = process.env.ORDER_NOTIFICATION_ADMIN_EMAIL;

  if (!apiKey || !from) {
    return Response.json({
      ok: true,
      skipped: true,
      message: 'Resend order notification is not configured.',
    });
  }

  try {
    const body = await request.json();
    const { order, customer } = body;
    const customerEmail = customer?.email || order?.user_email;

    if (!order?.id && !order?.invoiceNumber) {
      return Response.json({ ok: false, message: 'Order ID is required.' }, { status: 400 });
    }

    const recipients = [
      customerEmail
        ? {
            to: customerEmail,
            subject: `CivilMart order ${order.id || order.invoiceNumber} received`,
            email: buildCustomerOrderEmail({ order, customer }),
          }
        : null,
      adminEmail
        ? {
            to: adminEmail,
            subject: `New CivilMart order ${order.id || order.invoiceNumber}`,
            email: buildAdminOrderEmail({ order, customer }),
          }
        : null,
    ].filter(Boolean);

    const uniqueRecipients = Array.from(
      recipients
        .reduce((recipientMap, recipient) => {
          const key = recipient.to.toLowerCase();
          if (!recipientMap.has(key)) {
            recipientMap.set(key, recipient);
          }
          return recipientMap;
        }, new Map())
        .values()
    );

    if (uniqueRecipients.length === 0) {
      return Response.json({
        ok: true,
        skipped: true,
        message: 'No order notification recipients configured.',
      });
    }

    const results = await Promise.all(
      uniqueRecipients.map((recipient) =>
        sendResendEmail({
          apiKey,
          from,
          to: recipient.to,
          subject: recipient.subject,
          html: recipient.email.html,
          text: recipient.email.text,
        })
      )
    );

    return Response.json({ ok: true, sent: results.length });
  } catch (error) {
    return Response.json(
      { ok: false, message: error.message || 'Unable to send order notification.' },
      { status: 500 }
    );
  }
}
