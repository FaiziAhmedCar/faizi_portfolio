import { cloudifyUrl } from "../lib/cloudify.js";

export const navLinks = [
  {
    id: 1,
    name: "Home",
    href: "#home",
  },
  {
    id: 2,
    name: "About",
    href: "#about",
  },
  {
    id: 3,
    name: "Work",
    href: "#work",
  },
  {
    id: 4,
    name: "Contact",
    href: "#contact",
  },
];

export const clientReviews = [
  {
    id: 1,
    name: "Emily Johnson",
    position: "Marketing Director at GreenLeaf",
    img: cloudifyUrl("assets/review1.png"),
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
  },
  {
    id: 2,
    name: "Mark Rogers",
    position: "Founder of TechGear Shop",
    img: cloudifyUrl("assets/review2.png"),
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.",
  },
  {
    id: 3,
    name: "John Dohsas",
    position: "Project Manager at UrbanTech ",
    img: cloudifyUrl("assets/review3.png"),
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
  },
  {
    id: 4,
    name: "Ether Smith",
    position: "CEO of BrightStar Enterprises",
    img: cloudifyUrl("assets/review4.png"),
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.",
  },
];

export const myProjects = [
  {
    title: "Self-Hosted Cloudify VPS Instance",
    desc: "A self-hosted media management platform built as a Cloudinary alternative for uploading, transforming, and serving images, videos, and 3D assets.",
    subdesc:
      "Built using the MERN stack, Next.js, Node.js, and MongoDB on VPS infrastructure with full control over media storage, API keys, and CDN delivery.",
    href: "https://hp9kznowoq9d56d62na5hqje.72.62.197.236.sslip.io",
    texture: cloudifyUrl("/live/cloudify-scroll"),
    logo: cloudifyUrl("/live/cloudify-logo"),
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: cloudifyUrl("/assets/spotlight1.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "TailwindCSS", path: cloudifyUrl("assets/tailwindcss.png") },
    ],
  },
  {
    title: "ML7 Production",
    desc: "Modern production and business website for ML7 Production focused on responsive design, clean content presentation, and business requirements.",
    subdesc:
      "Engineered with Next.js, React.js, JavaScript, HTML5, and CSS3 for fast page loads and seamless cross-device responsiveness.",
    href: "https://ml7production.in",
    texture: cloudifyUrl("/live/ml7production-scroll"),
    logo: cloudifyUrl("/live/ml7production-logo"),
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: cloudifyUrl("/assets/spotlight2.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "HTML", path: cloudifyUrl("/assets/html.svg") },
    ],
  },
  {
    title: "Rama Overseas",
    desc: "Professional business website for Rama Overseas featuring responsive frontend implementation and modern web architecture.",
    subdesc:
      "Built with Next.js, React.js, JavaScript, HTML5, and CSS3 to deliver a reliable, business-ready online presence.",
    href: "https://ramaoverseas.in",
    texture: cloudifyUrl("/live/ramaoverseas-scroll"),
    logo: cloudifyUrl("/live/ramaoverseas-logo"),
    logoStyle: {
      backgroundColor: "#60f5a1",
      background:
        "linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(208, 213, 221, 1)",
      boxShadow: "0px 0px 60px 0px rgba(35, 131, 96, 0.3)",
    },
    spotlight: cloudifyUrl("/assets/spotlight3.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "HTML", path: cloudifyUrl("/assets/html.svg") },
    ],
  },
  {
    title: "Rashmika Mix and Match",
    desc: "Single-vendor e-commerce platform for managing and showcasing products and facilitating smooth online purchasing.",
    subdesc:
      "Includes product listing and management, cart and checkout flows, responsive customer-facing UI, and full MERN + Next.js backend database integration.",
    href: "https://rashmikamixandmatch.com",
    texture: cloudifyUrl("/live/rashmikamixandmatch-scroll"),
    logo: cloudifyUrl("/live/rashmikamixandmatch-logo"),
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: cloudifyUrl("/assets/spotlight4.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "TailwindCSS", path: cloudifyUrl("assets/tailwindcss.png") },
    ],
  },
  {
    title: "RockGain Advisory & Distribution Pvt. Ltd.",
    desc: "Corporate business website for RockGain Advisory & Distribution Pvt. Ltd., implementing a professional financial & advisory web presence.",
    subdesc:
      "Built with Next.js, React.js, JavaScript, HTML5, and CSS3 with clean information architecture and responsive layouts.",
    href: "https://rockgain.in",
    texture: cloudifyUrl("/live/rockgain-scroll"),
    logo: cloudifyUrl("/live/rockgain-logo"),
    logoStyle: {
      backgroundColor: "#1C1A43",
      border: "0.2px solid #252262",
      boxShadow: "0px 0px 60px 0px #635BFF4D",
    },
    spotlight: cloudifyUrl("/assets/spotlight5.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "HTML", path: cloudifyUrl("/assets/html.svg") },
    ],
  },
  {
    title: "Arora Yarn Traders",
    desc: "Single-vendor e-commerce website focused on bath mat products, featuring a full product catalog, detail pages, and online ordering.",
    subdesc:
      "Built with the MERN stack, Next.js, Node.js, Express.js, and MongoDB for responsive browsing and backend-driven catalog management.",
    href: "https://arorayarntraders.in",
    texture: cloudifyUrl("/live/arorayarntraders-scroll"),
    logo: cloudifyUrl("/live/arorayarntraders-logo"),
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: cloudifyUrl("/assets/spotlight1.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "TailwindCSS", path: cloudifyUrl("assets/tailwindcss.png") },
    ],
  },
  {
    title: "Digital Vibe Solutions",
    desc: "Official company website for Digital Vibe Solutions with modern UI implementation, business content management, and backend integration.",
    subdesc:
      "Developed and maintained using Next.js, React.js, JavaScript, HTML5, and CSS3 with responsive layouts across all devices.",
    href: "http://digitalvibesolutions.com",
    texture: cloudifyUrl("/live/digitalvibesolutions-scroll"),
    logo: cloudifyUrl("/live/digitalvibesolutions-logo"),
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: cloudifyUrl("/assets/spotlight2.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "HTML", path: cloudifyUrl("/assets/html.svg") },
    ],
  },
  {
    title: "Luxury Address",
    desc: "Single-vendor real estate platform for showcasing and managing luxury property listings, details, and inquiries.",
    subdesc:
      "Built with the MERN stack, Next.js, Node.js, Express.js, and MongoDB for database-driven property listings and responsive real estate browsing.",
    href: "https://luxuryaddress.in",
    texture: cloudifyUrl("/live/luxuryaddress-scroll"),
    logo: cloudifyUrl("/live/luxuryaddress-logo"),
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: cloudifyUrl("/assets/spotlight3.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "TailwindCSS", path: cloudifyUrl("assets/tailwindcss.png") },
    ],
  },
  {
    title: "Pre-Rented Property",
    desc: "Real estate platform focused on pre-rented investment properties with search, browsing, property details, and backend integration.",
    subdesc:
      "Built with the MERN stack, Next.js, Node.js, Express.js, and MongoDB to deliver fast, database-backed property discovery.",
    href: "https://prerentedproperty.in",
    texture: cloudifyUrl("/live/prerentedproperty-scroll"),
    logo: cloudifyUrl("/live/prerentedproperty-logo"),
    logoStyle: {
      backgroundColor: "#1C1A43",
      border: "0.2px solid #252262",
      boxShadow: "0px 0px 60px 0px #635BFF4D",
    },
    spotlight: cloudifyUrl("/assets/spotlight4.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "TailwindCSS", path: cloudifyUrl("assets/tailwindcss.png") },
    ],
  },
  {
    title: "Pre-Leased Property",
    desc: "Commercial real estate investment platform for discovering verified pre-leased properties across Delhi NCR with rental yield, tenant credibility, and lease term comparison.",
    subdesc:
      "Built with Next.js, React.js, Tailwind CSS, Node.js, and MongoDB featuring city-wise property discovery, yield & ROI breakdowns, brand tenant showcases, and inquiry workflows.",
    href: "https://www.preleasedproperty.co.in/",
    texture: "/textures/project/preleasedproperty.webm",
    logo: "/assets/preleasedproperty-logo.png",
    logoStyle: {
      backgroundColor: "#141210",
      border: "0.2px solid #C79F5B",
      boxShadow: "0px 0px 60px 0px #C79F5B4D",
    },
    spotlight: cloudifyUrl("/assets/spotlight3.png"),
    tags: [
      { id: 1, name: "React.js", path: cloudifyUrl("/assets/react.svg") },
      { id: 2, name: "JavaScript", path: cloudifyUrl("/assets/javascript.svg") },
      { id: 3, name: "TailwindCSS", path: cloudifyUrl("assets/tailwindcss.png") },
    ],
  },
  {
    title: "iPhone-15-Clone-site",
    desc: "Experience the elegance of the iPhone 15 Titanium through this immersive and responsive website. Built with React.js and styled using Tailwind CSS, the site delivers a sleek, modern interface enriched with dynamic animations.",
    subdesc:
      "Leveraging the power of Three.js for stunning 3D visuals and GSAP for fluid transitions, this project brings the iPhone 15 Titanium to life. Fully responsive and deployed via GitHub Pages, it ensures seamless accessibility across all devices.",
    href: "https://faiziahmedcar.github.io/iPhone-15-Clone-site/",
    texture: cloudifyUrl("/assets/ProjectSource/iPhone15.mp4"),
    logo: cloudifyUrl("/assets/ProjectSource/iPhone15.svg"),
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: cloudifyUrl("/assets/spotlight1.png"),
    tags: [
      {
        id: 1,
        name: "React.js",
        path: cloudifyUrl("/assets/react.svg"),
      },
      {
        id: 2,
        name: "TailwindCSS",
        path: cloudifyUrl("assets/tailwindcss.png"),
      },
      {
        id: 3,
        name: "JavaScript",
        path: cloudifyUrl("/assets/javascript.svg"),
      },
      {
        id: 4,
        name: "Three.js",
        path: cloudifyUrl("/assets/threejs.svg"),
      },
      {
        id: 5,
        name: "GSAP",
        path: cloudifyUrl("/assets/gsap.svg"),
      },
    ],
  },
  {
    title: "SpaceX Site Clone",
    desc: "A simple yet captivating SpaceX-inspired webpage, built using only HTML, CSS, and JavaScript. This project showcases a clean and visually appealing design, delivering an engaging user experience.",
    subdesc:
      "With smooth animations and a responsive layout, this SpaceX-themed site highlights the power of core web technologies. Crafted without frameworks, it demonstrates the elegance of pure HTML, CSS, and JavaScript in action.",
    href: "https://faiziahmedcar.github.io/project_4_Spacex/",
    texture: cloudifyUrl("/assets/ProjectSource/SpaceX.mp4"),
    logo: cloudifyUrl("/assets/ProjectSource/SpaceX_logo.svg"),
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: cloudifyUrl("/assets/spotlight2.png"),
    tags: [
      {
        id: 1,
        name: "HTML",
        path: cloudifyUrl("/assets/html.svg"),
      },
      {
        id: 2,
        name: "TailwindCSS",
        path: cloudifyUrl("assets/tailwindcss.png"),
      },
      {
        id: 3,
        name: "JavaScript",
        path: cloudifyUrl("/assets/javascript.svg"),
      }, 
    ],
  },
];

// isSmall=> 440px,   441px <=isMobile=> 768px,   769px<=isTablet=>1024
export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 70 : isMobile ? 80 : 120,
    cubeScale: isSmall ? 1 : isMobile ? 1.3 : 1.5,
    reactLogoScale: isSmall ? 0.25 : isMobile ? 0.3 : 0.3,
    ringScale: isSmall ? 1 : isMobile ? 1 : 20,
    targetScale: isSmall ? 2 : isMobile ? 2.3 : 2.5,

    deskPosition: isSmall
      ? [2.5, -4.5, 0]
      : isMobile
      ? [4.5, -12, 0]
      : [5, -10, 0],
    cubePosition: isSmall
      ? [5.5, -10, 0]
      : isMobile
      ? [15, -9, 0]
      : isTablet
      ? [5, -5, 0]
      : [19, -10, 0],
    reactLogoPosition: isSmall
      ? [5.5, 10, 0]
      : isMobile
      ? [15.5, 8, 0]
      : isTablet
      ? [5, 4, 0]
      : [14, 6, 0],
    ringPosition: isSmall
      ? [-12, 20, 0]
      : isMobile
      ? [-29, 14, 0]
      : isTablet
      ? [-12, 10, 0]
      : [-38, 13, 0],
    targetPosition: isSmall
      ? [-8, -15, -10]
      : isMobile
      ? [-14.5, -12, 0]
      : isTablet
      ? [-11, -7, -10]
      : [-25, -14, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: "Digital Vibe Solutions",
    pos: "Full Stack Developer | Software Developer | Team Lead",
    duration: "01-09-2025 - Present",
    title:
      "Developing and maintaining full-stack web applications across e-commerce, real estate, financial services, education, and business domains using the MERN stack, Next.js, REST APIs, and MongoDB. Handling end-to-end delivery from client requirements and UI/backend implementation to VPS/server deployment, production debugging, and guiding team members as a Team Lead.",
    icon: cloudifyUrl("/assets/FAIZI_LOGO.webp"),
    animation: "walk",
  },
  {
    id: 2,
    name: "Visvik PYT LTD",
    pos: "Full Stack Developer",
    duration: "01-03-2025 - 01-08-2025",
    title:
      "Developed full-stack web applications using the MERN stack (React.js, Node.js, Express.js, MongoDB), JavaScript, and REST APIs. Built responsive interfaces integrated with backend services, debugged application issues, and contributed to feature development and maintenance using Git.",
    icon: cloudifyUrl("/assets/react.svg"),
    animation: "robot",
  },
  {
    id: 3,
    name: "Sara Sae India Pvt Ltd",
    pos: "ERP Data Analyst",
    duration: "2024 - 2025",
    title:
      "After transitioning to the IT department at Sara Sae India Pvt Ltd, I took on the role of an ERP Data Analyst. I collaborate with a team to manage and oversee data within Epicor, a new enterprise software. My work involves ensuring data accuracy, streamlining processes, and contributing to its development before full-scale implementation.This experience has deepened my understanding of ERP systems and their impact on business operations.",
    icon: cloudifyUrl("/assets/Sara.png"),
    animation: "walk",
  },

  {
    id: 2,
    name: 'Sara Sae India Pvt Ltd',
    pos: "Purchase Executive",
    duration: "2024 - 2024",
    title:
      "As a Temporary Purchase Executive at Sara Sae India Pvt Ltd, I managed cost approvals, purchase orders, and material receipts in ERP. I coordinated with vendors, ensured accurate documentation, and generated reports. This role helped me gain core knowledge of industry workflows, procurement processes, and the operations of a well-organized company.",
    icon: cloudifyUrl("/assets/Sara.png"),
  },
  {
    id: 3,
    name: "MD INNOVATORS PVT LTD",
    pos: "STEM Teachers",
    duration: "2022 - 2023",
    title:
      "At MD Innovators Pvt Ltd, I taught STEM concepts through practical projects, including IoT, self-driving cars, Bluetooth-controlled cars, and robotic arms using Arduino and NodeMCU with C/C++. My role involved both teaching and continuous learning in robotics and machine learning, making technology accessible through hands-on experience.",
    icon: cloudifyUrl("/assets/MD.png"),
    animation: "robot",
  },
  {
    id: 4,
    name: "Happy Puppy",
    pos: "Dog Trainer",
    duration: "2020 - 2021",
    title:
      "During the lockdown, I worked as a Dog Trainer at Happy Puppy, where I gained my first job experience. Training dogs taught me patience, communication, and problem-solving—skills that now help me in web development. It was a rewarding journey that shaped my ability to learn, adapt, and teach effectively.",
    icon: cloudifyUrl("/assets/notion.svg"),
    animation: "run",
  },
];
