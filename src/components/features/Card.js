import React from "react";
import Reveal from "../layouts/Reveal";
import { PERSONAL_INFO } from "../../utils/constants";
import { trackPointer } from "../../utils/spotlight";

const CodeWindow = () => (
  <div
    className="mt-8 overflow-hidden rounded-2xl border border-line/10 bg-line/[0.04]"
    aria-hidden="true"
  >
    <div className="flex gap-1.5 border-b border-line/10 px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
    </div>
    <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-muted">
      <span className="text-designColor">const</span> developer = {"{\n"}
      {"  "}name: <span className="text-ink">"{PERSONAL_INFO.name}"</span>,{"\n"}
      {"  "}focus: <span className="text-ink">"{PERSONAL_INFO.specialty}"</span>,
      {"\n"}
      {"  "}stack: [<span className="text-ink">"React"</span>,{" "}
      <span className="text-ink">"TypeScript"</span>],{"\n"}
      {"};"}
    </pre>
  </div>
);

const Card = ({
  item: { title, des, icon },
  className = "",
  delay,
  showCode,
}) => {
  return (
    <Reveal className={className} delay={delay}>
      <article
        className="bento-card glass spotlight flex h-full min-h-[240px] w-full flex-col p-7"
        onMouseMove={trackPointer}
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-designColor/25 bg-designColor/10 text-2xl text-designColor">
          {icon}
        </span>
        <div className="mt-auto pt-8">
          <h2
            className={`font-titleFont font-extrabold tracking-tight text-ink ${
              showCode ? "text-3xl" : "text-xl"
            }`}
          >
            {title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">{des}</p>
        </div>
        {showCode && <CodeWindow />}
      </article>
    </Reveal>
  );
};

export default Card;
