
  import { ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
  const projects = [
    {
      title: "Fabrica Online Fashion Store",
      description:
        "An online fashion e-commerce platform built with PHP and MySQL, featuring user registration, product browsing, shopping cart, checkout, and an admin dashboard with M-Pesa and offline payment options.",
      image: "/projects/project1.png",
      tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      link: "https://vivian-shop.infinityfree.io",
      github: "https://github.com/mwobs/ecommerce-system",
    },
    {
      title: "Prime Hotel Management System",
      description:
        "A hotel management application designed to simplify hotel operations through a centralized system for managing hotel information and daily activities.",
      image: "/projects/project2.png",
      tags: ["Web Development", "Database Management", "Hotel Management"],
      link: "https://vivian-hotel.infinityfree.io",
      github: "https://github.com/mwobs/hotel-management-system",
    },
    
    {
      title: "Porto Alegre Flood Mapping & Infrastructure Exposure Analysis",
      description:
        "A QGIS-based analysis of the May 2024 floods in Porto Alegre, Brazil, using NASA OPERA satellite data, OpenStreetMap and IBGE datasets. Mapped 14.12% of the city as flooded, identifying 3,861 flood-exposed building features and approximately 26 km of roads within the mapped flood extent.",
      image: "/projects/project3.png",
      tags: [
        "QGIS",
        "GIS",
        "Remote Sensing",
        "Flood Mapping",
        "Spatial Analysis",
        "Infrastructure Exposure",
      ],
      link: "https://mwobs.github.io/Porto_Alegre_Flood_Mapping_Project/",
      github: "https://github.com/mwobs/Porto_Alegre_Flood_Mapping_Project",
    },

    
    {
      title: "Kibera Health Facilities & Population Map",
      description:
        "A QGIS-based spatial analysis project examining the distribution of health facilities across selected Kibera sub-locations in Nairobi, Kenya, in relation to population density. Uses geospatial data to explore healthcare accessibility and identify potential service gaps.",
      image: "/projects/project4.png",
      tags: [
        "QGIS",
        "GIS",
        "Spatial Analysis",
        "Healthcare Mapping",
        "Population Density",
        "Data Visualization",
      ],
      link: "https://mwobs.github.io/Kibera-Building-Density-Analysis/",
      github: "https://github.com/mwobs/Kibera-Building-Density-Analysis",
    },

    {
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio showcasing my background, technical skills, projects, and experience through a modern interface with interactive elements.",
      image: "/projects/project5.png",
      tags: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      link: "https://vivian-mukiri-portfolio.vercel.app/",
      github: "https://github.com/mwobs/Vivian-Mukiri-Portfolio",
    },
  ];


  export const Projects = () => {
    return (
      <section id="projects" className="py-32 relative overflow-hidden">
        {/* Bg glows */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center mx-auto max-w-3xl mb-16">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
              Featured Work
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in">
              Projects that
              <span className="font-serif italic font-normal text-white">
                {" "}make an impact.
              </span>
            </h2>

            <p className="text-muted-foreground animate-fade-in animation-delay-200">
              Explore a selection of my projects across web development and GIS,
              showcasing my ability to build functional digital solutions and use
              technology to address real-world challenges. Each project reflects
              my technical skills, creativity, and commitment to continuous learning.
            </p>
          </div>

          {/* projects grid */}

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0
                    bg-gradient-to-t from-card via-card/50
                    to-transparent opacity-60"
                  />
                  
                  {/* Overlay Links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </a>
                        <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="currentColor"
                      >
                        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.2 3.42 1.66.1-.74.4-1.24.72-1.53-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.28-2.61 5.23-5.1 5.5.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                      </svg>
                    </a>
                  </div>
                  </div>

               {/* content  */}
               <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </div>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
                          

              </div>
            ))}
          </div>

         {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div> 


        </div>
      </section>
    );
  };

