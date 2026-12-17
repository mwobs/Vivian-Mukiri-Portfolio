
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing clear, organized, and maintainable code to build reliable applications.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Creating responsive and efficient digital experiences that work smoothly across devices.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Sharing ideas, communicating effectively, and working with others to achieve common goals.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Exploring new technologies and creative approaches to solve real-world problems.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animate-delay-100 text-secondary-foreground">
              Turning ideas into
              <span className="font-serif italic font-normal text-white">
                {" "}meaningful digital experiences.
              </span>
            </h2>
        <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm an Applied Computing graduate with a passion for software
                development and creating digital solutions that make everyday
                tasks easier. My interest in technology has grown through
                learning, hands-on projects, and exploring how software can
                solve real-world problems.
              </p>

              <p>
                I enjoy building responsive and user-friendly web applications
                using technologies such as HTML, CSS, JavaScript, React,
                Tailwind CSS, PHP, and MySQL. I also have experience with
                Git and GitHub, and I enjoy turning ideas into functional
                digital experiences while continuously improving my skills.
              </p>

              <p>
                Beyond coding, I'm curious about emerging technologies,
                problem-solving, and learning new things. I'm always looking
                for opportunities to grow as a developer, collaborate with
                others, and contribute to projects that create meaningful
                impact.
              </p>
          </div>
          <div className="glass rounded-2xl p-6 glow-border animate-fade-in animatio-delay-300">
           <p className="text-lg font-medium italic text-foreground">
              My mission is to use technology and creativity to build meaningful
              digital solutions that solve real-world problems, simplify everyday
              tasks, and create positive experiences for the people who use them.
            </p>
          </div>
        </div>

        
        {/* Right Column - Highlights */}
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="glass p-6 rounded-2xl animate-fade-in"
                  style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>


        </div>
      </div>
    </section>
  );
};