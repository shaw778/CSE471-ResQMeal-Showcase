import nodemailer from "nodemailer";

// Sends an email with Gmail.
// Needs EMAIL_USER and EMAIL_PASS (a Gmail "App password") in backend/.env.
// If they are missing, the email is printed in the terminal instead, so the app still works.
// "attachments" is optional, e.g. [{ filename: "report.pdf", content: pdfBuffer }]
export const sendEmail = async ({ to, subject, text, html, attachments }) => {
  // Preferred on Render free (SMTP ports are blocked there): Resend's
  // HTTPS API. Set RESEND_API_KEY and EMAIL_FROM (a verified sender).
  const { RESEND_API_KEY, BREVO_API_KEY, EMAIL_FROM } = process.env;

  // Brevo HTTPS API: works with a single verified sender email, no
  // domain/DNS needed, unlike Resend's shared onboarding sender.
  if (BREVO_API_KEY && EMAIL_FROM) {
    try {
      const senderEmail = EMAIL_FROM.match(/<([^>]+)>/)?.[1] || EMAIL_FROM.trim();
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: { name: "ResQMeal", email: senderEmail },
          to: [{ email: to }],
          subject,
          textContent: text,
          htmlContent: html,
          attachment: attachments?.map((a) => ({
            name: a.filename,
            content: Buffer.from(a.content).toString("base64"),
          })),
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        return { sent: false, reason: result?.message || `Brevo failed (${response.status})` };
      }
      return { sent: true };
    } catch (error) {
      console.error("Email error:", error.message);
      return { sent: false, reason: error.message };
    }
  }
  if (RESEND_API_KEY && EMAIL_FROM) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: EMAIL_FROM,
          to: [to],
          subject,
          text,
          html,
          attachments: attachments?.map((a) => ({
            filename: a.filename,
            content: Buffer.from(a.content).toString("base64"),
          })),
        }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        return { sent: false, reason: result?.message || `Resend failed (${response.status})` };
      }
      return { sent: true };
    } catch (error) {
      console.error("Email error:", error.message);
      return { sent: false, reason: error.message };
    }
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    const files = attachments?.length ? ` | Attachments: ${attachments.map((a) => a.filename).join(", ")}` : "";
    console.log(`[Email not configured] To: ${to} | Subject: ${subject}${files}\n${text}`);
    return { sent: false, reason: "Email is not configured on the server" };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
      // Fail fast instead of hanging the request for minutes when SMTP is
      // unreachable. Note: Render free web services block outbound SMTP
      // ports 465/587, so Gmail SMTP cannot work there at all; on Render
      // free, email needs an HTTPS email API (or a paid instance).
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    await transporter.sendMail({ from: `"ResQMeal" <${EMAIL_USER}>`, to, subject, text, html, attachments });
    return { sent: true };
  } catch (error) {
    console.error("Email error:", error.message);
    return { sent: false, reason: error.message };
  }
};
