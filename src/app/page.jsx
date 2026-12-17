import { headers } from "next/headers";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
// import Clients from "../sections/Clients";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import Experience from "../sections/Experience";
import PageEffects from "../components/PageEffects";
import { getPortfolioData } from "../lib/portfolioData";
import { getSiteUrl } from "../lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const siteUrl = getSiteUrl(await headers());
  return {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "/" },
    title: "Faizi Ahmed | Full-Stack Web Developer (MERN & Next.js)",
    description:
      "Explore Faizi Ahmed's portfolio — Full-Stack Web Developer & Team Lead building production MERN & Next.js web applications, 3D Three.js sites, and Linux VPS deployments.",
    openGraph: {
      url: siteUrl,
      images: [
        {
          url: `${siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "Faizi Ahmed - Full-Stack Web Developer Portfolio",
        },
      ],
    },
    twitter: {
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

export default async function Home() {
  const { projects, experiences } = await getPortfolioData();
  const siteUrl = getSiteUrl(await headers());

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Faizi Ahmed Portfolio",
        description:
          "Portfolio of Faizi Ahmed, Full-Stack Web Developer & Software Developer specializing in MERN Stack and Next.js.",
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Faizi Ahmed",
        url: siteUrl,
        image: `${siteUrl}/og-image.png`,
        email: "mailto:faiziahmedcar@gmail.com",
        jobTitle: "Full-Stack Web Developer & Team Lead",
        description:
          "Full-Stack Web Developer with experience building e-commerce, real estate, financial, education, and media-management applications using React.js, Next.js, Node.js, Express.js, MongoDB, and Linux VPS infrastructure.",
        worksFor: {
          "@type": "Organization",
          name: "Digital Vibe Solutions",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "GRD TMT Dehradun",
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        sameAs: [
          "https://github.com/FaiziAhmedCar",
          "https://www.linkedin.com/in/faizi-ahmed-b2680b28b/",
        ],
        knowsAbout: [
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "JavaScript",
          "TypeScript",
          "Tailwind CSS",
          "Three.js",
          "REST APIs",
          "Linux VPS Deployment",
          "Git",
          "GitHub",
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Portfolio Projects by Faizi Ahmed",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "WebApplication",
            name: project.title,
            description: project.desc,
            url: project.href || siteUrl,
            applicationCategory: "WebApplication",
            author: { "@id": `${siteUrl}/#person` },
          },
        })),
      },
      ...(experiences.length > 0
        ? [
            {
              "@type": "ProfilePage",
              "@id": `${siteUrl}/#profile`,
              mainEntity: { "@id": `${siteUrl}/#person` },
              url: siteUrl,
            },
          ]
        : []),
    ],
  };

  return (
    <div className="max-w-7xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects projects={projects} />
        {/* <Clients /> */}
        <Experience experiences={experiences} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
