export const prerender = false; // Not needed in 'server' mode
import type { APIRoute } from "astro";
import { Resend } from "resend"

const resend = new Resend(import.meta.env.ASTRO_RESEND_API_KEY);
const emailList = ["nova@tfelec.net", "nora@tfelec.net"]

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");
  // Validate the data - you'll probably want to do more than this
  if (!name || !email || !message) {
    return new Response(
      JSON.stringify({
        message: "Missing required fields",
      }),
      { status: 400 },
    );
  }

  const { data: emailData, error: emailError } = await resend.emails.send({
    from: 'Updates <noreply@updates.tfelec.net>',
    to: emailList,
    subject: "New message from website!",
    html: `
      <h1>${name}</h1>
      <p>${email}</p>
      <p>${message}</p>

    `,
  })
  if (emailError) {
    return new Response(
      JSON.stringify({
        message: emailError,
      })
    )
  }
  // Do something with the data, then return a success response
  return new Response(
    JSON.stringify({
      message: "Success!",
      data: emailData
    }),
    { status: 200 },
  );
};
