
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  project1,
  project2,
  project3,
  
  git,
  python,
  jenkins,
  cucumber,
  selenium,
} from '../assets'


// Import Technoduxx separately
import mycompany from "../assets/company/technoduxx.png";


export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Manual Testing",
    icon: web,
  },
  {
    title: "Automation Testing",
    icon: mobile,
  },
  {
    title: "API Testing",
    icon: backend,
  },
];

const technologies = [
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Selenium",
    icon: selenium,
  },
  {
    name: "Cucumber",
    icon: cucumber,
  },
  {
    name: "Jenkins",
    icon: jenkins,
  },
 

];

const experiences = [
  {
    title: "QA Engineer",
    company_name: "Technoduxx",
    icon: mycompany,
    iconBg: "#383E56",
    date: "May 2023 - present",
    points: [
      "Develop, document, and execute test cases for regression and smoke testing across multiple concurrent projects",
      "Create automation scripts using Hybrid Framework with Selenium WebDriver and Python to automate high-priority regression test cases",
      "Execute/run tests, analyze test results, and provide comprehensive test reporting",
      "Handle E-commerce projects with strong understanding of CMS, Adobe Magento, and NetSuite ERP",
      "Successfully multitask across 3 projects simultaneously in a fast-paced environment",
      "Perform troubleshooting, debugging test cases, and fixing errors in automation scripts"
    ],
  },
];
const testimonials = [
  {
    testimonial:
      "She is dedicated and skillful Quality Professional. She has been working with me for more than two projects. Her attention to details and stress handling is always been up to the mark.",
    name: "Ananya Mishra",
    designation: "Engagement Manager",
    company: "TechnoDuxx",
  },
  {
    testimonial:
      "Her ability to understand requirements and test effectively is truly impressive.",
    name: "Syed Hisham Ali",
    designation: "Test Engineer",
    company: "Technoduxx",
  },
];

const projects = [
  {
    name: " PowerHouseNow",
    description:
      "Drafted robust test cases and executed regression and smoke testing for service provider-customer maintenance platform built on OutSystems Low Code Platform",
    tags: [
    ],
    image: project1,
    // source_code_link: "https://github.com/Rashijain19",
  },
  {
    name: "Magenta Mobility",
    description:
      " Contributed to Partner, Enterprise (mobile), and Mobility (web) apps for EV logistics solutions, handling UI and business logic testing for driver onboarding, live vehicle tracking, and vehicle/vendor management feature",
    tags: [
    ],
    image: project2,
    // source_code_link: "https://github.com/Rashijain19",
  },
  {
  name: "McNelius Dealer",
  description:
    "Validated front-end, NetSuite ERP, and Admin (Adobe Magento) business flow for batteries and equipment e-commerce platform",
  tags: [
  ],
  image: project3,
  // source_code_link: "https://github.com/Rashijain19",
},

];

export { services, technologies, experiences, testimonials, projects };
