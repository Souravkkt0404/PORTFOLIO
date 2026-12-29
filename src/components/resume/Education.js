import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiAward, FiFolder } from "react-icons/fi";
import ResumeCard from "./ResumeCard";
import Surana from "../../assets/images/surana.jpeg";
import DIATM from "../../assets/images/DIATM.jpg";
import DSSSV from "../../assets/images/DSSSV.jpg";
import RRMHS from "../../assets/images/RRMHS.avif";
import {
  CERTIFICATES_FILES_URL,
  EDUCATION_FILES_URL,
} from "../../utils/constants";

const educationData = [
  {
    title: "Master of Computer Applications (MCA)",
    subTitle: "Surana College Institute | Aug 2019 - Dec 2021",
    result: "8.2 CGPA",
    // percentage: "82%",
    des: "Pursued MCA with advanced coursework in OS, DBMS, OOPS, Web Development, AI, DSA, and Compiler Design.",
    image: Surana,
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    subTitle: "Management Institute of Durgapur (MID) | 2016 - 2019",
    result: "8 CGPA",
    // percentage: "80%",
    des: "Completed BCA with subjects including C/C++, OS, DBMS, OOPs, and Data Structures & Algorithms.",
    image: DIATM,
  },
  {
    title: "Higher Secondary School Education",
    subTitle: "Dubrajpur Sree Sree Sarada Vidyapith | 2014 - 2016",
    // result: "74.17%",
    percentage: "74.17%",
    des: "Studied HSC with Mathematics, English, Physics, Chemistry, and Biology.",
    image: DSSSV,
  },
  {
    title: "Primary & Secondary School Education",
    subTitle: "Ramakrishna Mission Ashram Ramharipur | 2007 - 2014",
    // result: "77.17%",
    percentage: "77.17%",
    des: "Completed SSC with English, Bengali-Hindi, Maths, Science, and Social Sciences.",
    image: RRMHS,
  },
];

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col gap-10"
    >
      <div className="pt-5 font-titleFont flex flex-col gap-3">
        <p className="text-sm font-bold tracking-[0.2em] text-designColor">2007 - 2021</p>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-ink">
          Educational Qualification
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch font-titleFont">
        {educationData.map((item, index) => (
          <ResumeCard
            key={index}
            title={item.title}
            subTitle={item.subTitle}
            result={item.result}
            percentage={item.percentage}
            des={item.des}
            image={item.image}
          />
        ))}
      </div>

      <section aria-labelledby="education-resources-heading" className="font-titleFont">
        <div className="mb-5 flex flex-col gap-3">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-designColor">
            Supporting documents
          </p>
          <h3
            id="education-resources-heading"
            className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink"
          >
            Education & certificates
          </h3>
          <p className="text-sm leading-7 text-muted">
            Browse education records, certificates, and related files.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href={EDUCATION_FILES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card glass flex items-center gap-4 rounded-3xl p-5"
          >
            <span className="bannerIcon shrink-0" aria-hidden="true">
              <FiFolder />
            </span>
            <span className="flex-1">
              <span className="block font-extrabold text-ink">Education documents</span>
              <span className="mt-1 block text-sm leading-6 text-muted">
                Supporting records and details for my education.
              </span>
            </span>
            <FiArrowUpRight className="shrink-0 text-designColor" aria-hidden="true" />
          </a>
          <a
            href={CERTIFICATES_FILES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bento-card glass flex items-center gap-4 rounded-3xl p-5"
          >
            <span className="bannerIcon shrink-0" aria-hidden="true">
              <FiAward />
            </span>
            <span className="flex-1">
              <span className="block font-extrabold text-ink">
                Certificates & related files
              </span>
              <span className="mt-1 block text-sm leading-6 text-muted">
                Browse certificates and other supporting files.
              </span>
            </span>
            <FiArrowUpRight className="shrink-0 text-designColor" aria-hidden="true" />
          </a>
        </div>
      </section>
    </motion.div>
  );
};

export default Education;
