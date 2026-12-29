import React, { useState } from "react";
import { toast } from "react-toastify";
import Title from "../layouts/Title";
import ContactLeft from "./ContactLeft";
import { trackPointer } from "../../utils/spotlight";
import { PERSONAL_INFO } from "../../utils/constants";

const Contact = () => {
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [draftHref, setDraftHref] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    setDraftHref("");
    const validationError = !username.trim()
      ? "Your name is required."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? "Enter a valid email address."
      : !subject.trim()
      ? "Subject is required."
      : !message.trim()
      ? "Message is required."
      : "";

    setErrMsg(validationError);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    const body = [
      `Name: ${username.trim()}`,
      `Reply email: ${email.trim()}`,
      ...(phoneNumber.trim() ? [`Phone: ${phoneNumber.trim()}`] : []),
      "",
      message.trim(),
    ].join("\r\n");
    setDraftHref(
      `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`
    );
  };

  return (
    <section id="contact" className="section-wrap w-full">
      <Title title="HAVE A PROJECT IN MIND?" des="Let&apos;s make it happen." />
      <p className="section-copy -mt-8 mb-10 max-w-2xl">
        Have a role, collaboration, or interesting challenge in mind? I&apos;d
        love to hear from you.
      </p>
      <div className="w-full">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <ContactLeft />
          <div
            className="contact-panel glass spotlight p-5 md:p-8"
            onMouseMove={trackPointer}
          >
            <form
              className="relative z-10 w-full flex flex-col gap-5"
              onSubmit={handleSend}
              onChange={() => {
                setDraftHref("");
                setErrMsg("");
              }}
            >
              <p className="text-sm leading-7 text-muted">
                Prepare an email draft, then open your email app to send it.
                This website does not send messages directly. If no email app
                opens, email{" "}
                <a className="text-designColor underline" href={`mailto:${PERSONAL_INFO.email}`}>
                  {PERSONAL_INFO.email}
                </a>{" "}
                using your preferred email service.
              </p>
              <div className="w-full flex flex-col lgl:flex-row gap-5">
                <div className="w-full lgl:w-1/2 flex flex-col gap-4">
                  <label htmlFor="contact-name" className="text-xs text-muted uppercase tracking-[0.14em]">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    onChange={(e) => setUsername(e.target.value)}
                    value={username}
                    className="contactInput"
                    type="text"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="w-full lgl:w-1/2 flex flex-col gap-4">
                  <label htmlFor="contact-phone" className="text-xs text-muted uppercase tracking-[0.14em]">
                    Phone number (optional)
                  </label>
                  <input
                    id="contact-phone"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    value={phoneNumber}
                    className="contactInput"
                    type="tel"
                    autoComplete="tel"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <label htmlFor="contact-email" className="text-xs text-muted uppercase tracking-[0.14em]">
                  Email
                </label>
                <input
                  id="contact-email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  className="contactInput"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="flex flex-col gap-4">
                <label htmlFor="contact-subject" className="text-xs text-muted uppercase tracking-[0.14em]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  onChange={(e) => setSubject(e.target.value)}
                  value={subject}
                  className="contactInput"
                  type="text"
                  required
                />
              </div>
              <div className="flex flex-col gap-4">
                <label htmlFor="contact-message" className="text-xs text-muted uppercase tracking-[0.14em]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  onChange={(e) => setMessage(e.target.value)}
                  value={message}
                  className="contactTextArea"
                  cols="30"
                  rows="8"
                  required
                />
              </div>
              <div className="w-full">
                <button
                  type="submit"
                  className="primary-button w-full"
                >
                  Prepare email draft
                </button>
              </div>

              {errMsg && (
                <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/5 py-3 text-center text-red-500 text-sm tracking-wide">
                  {errMsg}
                </p>
              )}
              {draftHref && (
                <div className="flex flex-col gap-3">
                  <p role="status" className="text-sm leading-7 text-muted">
                    Your draft is ready, but has not been sent. Open your email
                    app below, then review and send the message there.
                  </p>
                  <a href={draftHref} className="secondary-button">
                    Open email app
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
