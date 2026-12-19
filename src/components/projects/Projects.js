import React from "react";
import Title from "../layouts/Title";
import {
  DoctorAppointmentImg,
  projectFour,
  projectFive,
  projectExtra,
  TravelData,
  projectThree,
  SD_RO,
} from "../../assets/index";
import ProjectsCard from "./ProjectsCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="section-wrap section-rule w-full border-b"
    >
      <Title title="WORK & COLLABORATIONS" des="Selected projects" />
      <p className="section-copy -mt-8 mb-10 max-w-2xl">
        Client work and personal builds, each designed to solve a real need.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <ProjectsCard
          featured
          title="Shree Durga Enterprise"
          des="A clear, responsive website for an RO water purifier business in Asansol, helping customers explore service, installation, and filter replacement."
          websiteLink="https://shree-durga-enterprise-website.vercel.app/"
          category="Client website"
          src={SD_RO}
         />
        <ProjectsCard
          title="Joannah Fancy Costumes"
          des="A website for costume rentals, sales, and custom stitching for events, schools, and celebrations."
          src={projectThree}
          githubLink="https://github.com/mihirc0111/Secrets"
          websiteLink="https://joannah-fancy-costumes.localo.site/"
        />

        <ProjectsCard
          title="Shooline Consultancy Website"
          des="A professional website presenting legal services across criminal, cheque-bounce, and matrimonial matters."
          src={projectExtra}
          githubLink="https://github.com/mihirc0111/Secrets"
          websiteLink="https://www.shoolinconsultancy.org/"
        />
        <ProjectsCard
          title="After School Diaries"
          des="An interactive collection of childhood cartoon and show songs, with audio that plays when a title is selected."
          src={projectFour}
          githubLink="https://github.com/mihirc0111/AfterSchoolDiaries-HTML-CSS-JS-BootStrap-Website"
          websiteLink="https://mihirc0111.github.io/AfterSchoolDiaries-HTML-CSS-JS-BootStrap-Website/"
        />
        <ProjectsCard
          title="Weather Website"
          des="A weather app built with Node.js, Express, Bootstrap, and the OpenWeather API."
          src={projectFive}
          githubLink="https://github.com/mihirc0111/Weather-Website-UsingAPI--node.js--express.js"
          websiteLink="https://mihirs-weather-website.onrender.com/"
        />
        <ProjectsCard
          title="Travel Landing Page"
          des="A destination-focused landing page designed to make trip inspiration easy to explore."
          src={TravelData}
          githubLink="https://github.com/mihirc0111/Face-Detection-ML-Project-Python.git"
          websiteLink="https://travel-landing-page-sourav.vercel.app/"
        />
        <ProjectsCard
          title="Doctor Appointment Booking"
          des="A booking experience for discovering doctors and scheduling appointments online."
          src={DoctorAppointmentImg}
          githubLink="https://github.com/mihirc0111/Secrets"
          websiteLink="https://doctor-appointment-booking-system-roan.vercel.app/"
        />
      </div>
    </section>
  );
};

export default Projects;
