export type ContactForm = { name: string; email: string; message: string };

export function validateContact(form: ContactForm) {
  const email = form.email.trim();
  return {
    name: form.name.trim() ? "" : "Please enter your name.",
    email: !email ? "Please enter your email address."
      : /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email) ? "" : "Enter a valid email address.",
    message: !form.message.trim() ? "Please enter your message."
      : form.message.length > 500 ? "Message cannot exceed 500 characters." : "",
  };
}
