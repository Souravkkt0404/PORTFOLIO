import React from "react";
import Title from "../layouts/Title";
import Card from "./Card";
import { featuresData } from "../../data/data";

// Bento tile sizes, in the same order as `featuresData`.
const tileClasses = [
  "md:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
  "md:col-span-2",
];

const Features = () => {
  return (
    <section id="features" className="section-wrap w-full">
      <Title title="MY EXPERTISE" des="What I bring to the table" />
      <p className="section-copy -mt-8 mb-10 max-w-2xl">
        From the first sketch to the final interaction, I make digital
        experiences feel clear, fast, and considered.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {featuresData?.map((item, index) => (
          <Card
            item={item}
            key={item.id}
            className={tileClasses[index]}
            delay={(index % 3) * 0.08}
            showCode={index === 0}
          />
        ))}
      </div>
    </section>
  );
};

export default Features;
