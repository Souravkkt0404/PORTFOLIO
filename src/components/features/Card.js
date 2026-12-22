import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const Card = ({ item: { title, des, icon } }) => {
  return (
    <article className="feature-card w-full p-7 md:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1">
      <div>
        <div className="flex items-start justify-between">
          <div className="feature-card-icon text-4xl">
            {icon ? (
              <span>{icon}</span>
            ) : (
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-designColor/20 bg-designColor/10 text-sm font-bold">01</span>
            )}
          </div>
          <FiArrowUpRight className="text-xl text-gray-600 transition-colors group-hover:text-designColor" />
        </div>
        <h2 className="mt-8 text-xl md:text-2xl font-titleFont font-bold text-gray-100">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-gray-400">{des}</p>
      </div>
      <span className="mt-7 h-px w-12 bg-gradient-to-r from-designColor to-blue-400 transition-all group-hover:w-20" />
    </article>
  );
};

export default Card;
