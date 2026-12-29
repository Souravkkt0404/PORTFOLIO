import React, { useState } from "react";
import { toast } from "react-toastify";
import Title from "../layouts/Title";
import ContactLeft from "./ContactLeft";
import { trackPointer } from "../../utils/spotlight";

const Contact = () => {
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const emailValidation = (email) => {
    const emailRegex = /^\w+([-]?\w+)*@\w+([-]?\w+)*(\.\w{2,3})+$/;
    return emailRegex.exec(email) !== null;
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (username === "") {
      setErrMsg("Username is required!");
      toast.error("Username is required!");
    } else if (phoneNumber === "") {
      toast.error("Phone number is required!");
    } else if (email === "") {
      setErrMsg("Please give your Email!");
      toast.error("Please give your Email!");
    } else if (!emailValidation(email)) {
      setErrMsg("Give a valid Email!");
      toast.error("Give a valid Email!");
    } else if (subject === "") {
      setErrMsg("Please give your Subject!");
      toast.error("Please give your Subject!");
    } else if (message === "") {
      setErrMsg("Message is required!");
      toast.error("Message is required!");
    } else {
      setSuccessMsg(
        `Thank you dear ${username}, Your Messages has been sent Successfully!`
      );
      setErrMsg("");
      setUsername("");
      setPhoneNumber("");
      setEmail("");
      setSubject("");
      setMessage("");
      toast.success(
        `Thank you dear ${username}, Your Messages has been sent Successfully!`
      );
    }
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
            <form className="relative z-10 w-full flex flex-col gap-5">
              <div className="w-full flex flex-col lgl:flex-row gap-5">
                <div className="w-full lgl:w-1/2 flex flex-col gap-4">
                  <label htmlFor="contact-name" className="text-xs text-muted uppercase tracking-[0.14em]">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    onChange={(e) => setUsername(e.target.value)}
                    value={username}
                    className={`${
                      errMsg === "Username is required!" &&
                      "outline-designColor"
                    } contactInput`}
                    type="text"
                    autoComplete="name"
                  />
                </div>
                <div className="w-full lgl:w-1/2 flex flex-col gap-4">
                  <label htmlFor="contact-phone" className="text-xs text-muted uppercase tracking-[0.14em]">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    value={phoneNumber}
                    className={`${
                      errMsg === "Phone number is required!" &&
                      "outline-designColor"
                    } contactInput`}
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
                  className={`${
                    errMsg === "Please give your Email!" &&
                    "outline-designColor"
                  } contactInput`}
                  type="email"
                  autoComplete="email"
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
                  className={`${
                    errMsg === "Please give your Subject!" &&
                    "outline-designColor"
                  } contactInput`}
                  type="text"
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
                  className={`${
                    errMsg === "Message is required!" && "outline-designColor"
                  } contactTextArea`}
                  cols="30"
                  rows="8"
                />
              </div>
              <div className="w-full">
                <button
                  type="button"
                  onClick={handleSend}
                  className="primary-button w-full"
                >
                  Send Message
                </button>
              </div>

              {errMsg && (
                <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/5 py-3 text-center text-red-500 text-sm tracking-wide">
                  {errMsg}
                </p>
              )}
              {successMsg && (
                <p role="status" className="rounded-xl border border-green-400/20 bg-green-400/5 py-3 text-center text-green-600 text-sm tracking-wide">
                  {successMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
