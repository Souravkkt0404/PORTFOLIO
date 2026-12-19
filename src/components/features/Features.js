import React from "react";
import Title from "../layouts/Title";
import Card from "./Card";
import { featuresData } from "../../data/data";
const Features = () => {
  return (
    <section
      id="features"
      className="section-wrap section-rule w-full border-b"
    >
      <Title title="MY EXPERTISE" des="What I bring to the table" />
      <p className="section-copy -mt-8 mb-10 max-w-2xl">
        From the first sketch to the final interaction, I make digital
        experiences feel clear, fast, and considered.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {featuresData?.map((item) => (
          <Card item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
};

export default Features;
