import React from "react";
import { createRoot } from "react-dom/client";
import { act, Simulate } from "react-dom/test-utils";
import { toast } from "react-toastify";
import Contact from "./Contact";
import { PERSONAL_INFO } from "../../utils/constants";

jest.mock("react-toastify", () => ({ toast: { error: jest.fn() } }));
jest.mock("./ContactLeft", () => () => null);
jest.mock("../layouts/Title", () => () => null);

let container;
let root;
const previousActEnvironment = global.IS_REACT_ACT_ENVIRONMENT;

beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
});

afterAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = previousActEnvironment;
});

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<Contact />));
  jest.clearAllMocks();
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const fill = (id, value) => {
  const input = container.querySelector(`#contact-${id}`);
  act(() => Simulate.change(input, { target: { value } }));
};

const submit = () => {
  act(() => Simulate.submit(container.querySelector("form")));
};

test("prepares an encoded email draft without claiming delivery or clearing fields", () => {
  fill("name", " Recruiter ");
  fill("email", "recruiter+jobs@example.com");
  fill("subject", "React & TypeScript #role");
  fill("message", "Hello & welcome!\nInterview?");
  submit();

  const link = [...container.querySelectorAll("a")].find(
    (element) => element.textContent === "Open email app"
  );
  const url = new URL(link.href);
  expect(url.pathname).toBe(PERSONAL_INFO.email);
  expect(url.searchParams.get("subject")).toBe("React & TypeScript #role");
  expect(url.searchParams.get("body")).toBe(
    "Name: Recruiter\r\nReply email: recruiter+jobs@example.com\r\n\r\nHello & welcome!\nInterview?"
  );
  expect(container.querySelector('[role="status"]').textContent).toContain("has not been sent");
  expect(container.querySelector("#contact-message").value).toBe("Hello & welcome!\nInterview?");
  expect(toast.error).not.toHaveBeenCalled();

  fill("subject", "Updated role");
  expect(container.querySelector('[role="status"]')).toBeNull();
});

test.each([
  ["name", "   ", "Your name is required."],
  ["email", "invalid", "Enter a valid email address."],
  ["subject", "   ", "Subject is required."],
  ["message", "   ", "Message is required."],
])("rejects an invalid %s instead of preparing a draft", (field, value, error) => {
  fill("name", "Recruiter");
  fill("email", "recruiter@example.com");
  fill("subject", "Job opportunity");
  fill("message", "Please contact me.");
  fill(field, value);
  submit();

  expect(container.querySelector('[role="alert"]').textContent).toBe(error);
  expect(container.querySelector('[role="status"]')).toBeNull();
  expect(toast.error).toHaveBeenCalledWith(error);
});

test("includes an optional phone number in the draft", () => {
  fill("name", "Recruiter");
  fill("email", "recruiter@example.com");
  fill("subject", "Job opportunity");
  fill("message", "Please contact me.");
  fill("phone", " +1 555 0100 ");
  submit();

  const link = [...container.querySelectorAll("a")].find(
    (element) => element.textContent === "Open email app"
  );
  expect(new URL(link.href).searchParams.get("body")).toContain("Phone: +1 555 0100");
});
