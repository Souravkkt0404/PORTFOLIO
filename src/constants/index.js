import {
  FaLinkedinIn,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaBootstrap,
  FaFilePdf,
  FaDatabase,
  FaPython,
  FaGoogle,
  FaPaintBrush,
  FaProjectDiagram,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiGithub,
  SiGmail,
  SiNextdotjs,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiSass,
  SiRedux,
  SiGraphql,
  SiSelenium,
  SiFigma,
  SiJira,
} from "react-icons/si";
import { AiOutlineApi } from "react-icons/ai";
import { PERSONAL_INFO } from "../utils/constants";

export const navLinksData = [
  { _id: 1001, title: "Home", link: "home" },
  { _id: 1002, title: "Features", link: "features" },
  { _id: 1003, title: "Projects", link: "projects" },
  { _id: 1004, title: "Resume", link: "resume" },
  { _id: 1006, title: "Contact", link: "contact" },
];

export const mediaLinks = [
  {
    href: PERSONAL_INFO.githubUrl,
    icon: <SiGithub />,
    title: "GitHub",
  },
  {
    href: `mailto:${PERSONAL_INFO.email}`,
    icon: <SiGmail />,
    title: "Gmail",
  },
  {
    href: PERSONAL_INFO.linkedinUrl,
    icon: <FaLinkedinIn />,
    title: "LinkedIn",
  },
  {
    href: PERSONAL_INFO.resumeUrl,
    icon: <FaFilePdf />,
    title: "My Resume in Docs",
  },
];

export const webDevIcons = [
  { icon: <FaReact /> },
  { icon: <FaHtml5 /> },
  { icon: <FaBootstrap /> },
  { icon: <FaNodeJs /> },
  { icon: <SiTailwindcss /> },
  { icon: <SiNextdotjs /> },
];

export const footerSections = [
  {
    title: "Quick Project Link",
    links: [
      { href: "https://acewebsolution.com/", title: "Ace Web Solution" },
      {
        href: "https://www.joannahfancycostumes.in/",
        title: "Joannah Fancy Costumes",
      },
      {
        href: "https://super-chaja-eefc61.netlify.app/",
        title: "TRAVEL TO EXPLORE",
      },
      {
        href: "https://www.shoolinconsultancy.org/",
        title: "Shoolin Consultancy",
      },
    ],
  },
  {
    title: "Youtube Vlogs",
    links: [
      {
        href: "https://www.youtube.com/watch?v=HRynORyDY2M",
        title: "Rk in Bangalore",
      },
      {
        href: "https://www.youtube.com/video/igzjQkJZAxw",
        title: "Explore Adiyogi",
      },
      {
        href: "https://www.youtube.com/video/YOYuF3yZF-0",
        title: "Varanasi Tour",
      },
      {
        href: "https://www.youtube.com/channel/UChC0cB2n_-n27-STBvGP2NQ/",
        title: "Others",
      },
    ],
  },
];

export const skillCategories = [
  {
    name: "Frontend & UI",
    description: "Languages, frameworks, and styling tools for web interfaces.",
    example: "At HUDINI and Ennoventure, I implemented and maintained React interfaces. Personal builds include responsive travel and business websites.",
  },
  {
    name: "Backend & APIs",
    description: "Server-side development, API integration, and authentication.",
    example: "The Weather Website uses Node.js, Express, Bootstrap, and the OpenWeather API.",
  },
  {
    name: "Platform development",
    description: "Application customization and workflow development.",
    example: "At Infosys, I developed ServiceNow applications with JavaScript and the Glide API, including Business Rules, Client Scripts, UI Policies, and Script Includes.",
  },
  {
    name: "Data & automation",
    description: "Additional tools in my toolkit for data and automation tasks.",
  },
  {
    name: "Design & delivery",
    description: "Tools and practices for design collaboration and software delivery.",
    example: "At HUDINI, I collaborated with designers and backend developers and supported junior developers.",
  },
];

export const skillset = [
  { name: "SQL", category: "Data & automation", icon: <FaDatabase className="text-designColor" /> },
  { name: "Python", category: "Data & automation", icon: <FaPython className="text-blue-500" /> },
  { name: "HTML", category: "Frontend & UI", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "CSS", category: "Frontend & UI", icon: <SiCss3 className="text-sky-400" /> },
  { name: "JavaScript", category: "Frontend & UI", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", category: "Frontend & UI", icon: <SiTypescript className="text-sky-600" /> },
  { name: "RESTful APIs", category: "Backend & APIs", icon: <AiOutlineApi className="text-teal-400" /> },
  { name: "Tailwind CSS", category: "Frontend & UI", icon: <SiTailwindcss className="text-cyan-400" /> },
  { name: "Bootstrap CSS", category: "Frontend & UI", icon: <FaBootstrap className="text-purple-600" /> },
  { name: "SASS", category: "Frontend & UI", icon: <SiSass className="text-pink-500" /> },
  { name: "Google OAuth, Cookies, Session / Local Storage", category: "Backend & APIs", icon: <FaGoogle className="text-red-500" /> },
  { name: "ServiceNow Developer", category: "Platform development", icon: <FaProjectDiagram className="text-white" /> },
  { name: "Figma, Adobe Photoshop, Adobe Illustrator", category: "Design & delivery", icon: <SiFigma className="text-pink-500" /> },
  { name: "Agile Methodology, Scrum, Jira, Trello", category: "Design & delivery", icon: <SiJira className="text-blue-500" /> },
  { name: "React", category: "Frontend & UI", icon: <FaReact className="text-blue-400" /> },
  { name: "Next.js", category: "Frontend & UI", icon: <SiNextdotjs className="text-gray-200" /> },
  { name: "Node", category: "Backend & APIs", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Modern UI", category: "Frontend & UI", icon: <FaPaintBrush className="text-white" /> },
  { name: "Git & GitHub", category: "Design & delivery", icon: <SiGithub className="text-gray-300" /> },
  { name: "Redux", category: "Frontend & UI", icon: <SiRedux className="text-purple-500" /> },
  { name: "GraphQL", category: "Backend & APIs", icon: <SiGraphql className="text-pink-600" /> },
  { name: "Passport, Postman API, OpenCV", category: "Backend & APIs", icon: <AiOutlineApi className="text-teal-400" /> },
  { name: "Web Scraping (Selenium | BeautifulSoup)", category: "Data & automation", icon: <SiSelenium className="text-white" /> },
];
