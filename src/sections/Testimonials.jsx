import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "Vivian demonstrated a strong willingness to learn and adapt to new technologies. She was proactive in handling ICT support tasks, showed good problem-solving skills, and approached her responsibilities with dedication and professionalism.",
    author: "Myron Kipng'etich",
    role: "ICT Officer, Safari Park Hotel & Casino",
  },
  {
    quote:
      "Vivian was hardworking, dependable, and eager to develop her technical skills. She worked well with others and showed initiative when handling computer, networking, and general IT support tasks.",
    author: "Nair Sreekmar",
    role: "Senior Manager, Safari Park Hotel & Casino",
  },
  {
    quote:
      "Vivian showed commitment, a positive attitude, and a genuine interest in technology. She was willing to learn, take on new challenges, and contribute to the team's activities while continuously developing her technical abilities.",
    author: "Juma Were",
    role: "ICT Officer, LAPFUND",
  },
];

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  
  const previous = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials"
    className="py-32 relative overflow-hidden">
      
      <div
      className="absolute top-1/2 left-1/2 w-[800px] h-[800px]
       bg-primary/5 rounded-full blur-3xl -translate-x-1/2 
       -translate-y-1/2"
    />
  <div 
  className="container mx-auto px-6 relative z-10">
    {/* section header */}
    <div className="text-center max-w-3xl mx-auto mb-16">
      <span className="text-secondary-foreground text-sm font-medium
      tracking-wider uppercase animate-fade-in">
        What People Say
      </span>

      <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in
      animation-delay-100 text-secondary-foreground">
        Kind words from {" "}
        <span className="font-serif italic font-normal text-white">
        amazing people
        </span>
      </h2>

    </div>

    {/* Testimonials carousel */}
    <div className="max-w-4xl ms-auto">
      <div className="relative" >
        {/* main testimonials */}
        <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-100">
          <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center ">
            <Quote className="w-6 h-6 text-primary-foreground" />
          </div>
          <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
            "{testimonials[activeIdx].quote}"
            </blockquote>
          <div>
          <div className="font-semibold">{testimonials[activeIdx].author}</div>
          <div className="text-sm text-muted-foreground">{testimonials[activeIdx].role}</div>
        </div>
      </div>

      {/*  Testimonials navigation*/}
      <div className="flex items-center justify-center gap-4 mt-8"> 
        <button className="p-3 rounded-full glass hover:bg-primary/10
         hover:text-primary transition-all" onClick={previous}>
          <ChevronLeft />
        </button>

        
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button key={idx}
              onClick={() => setActiveIdx(idx)} 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeIdx ? 
                "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50" }`} />
            ))}
          </div>
          <button onClick={next} className="p-3 rounded-full glass hover:bg-primary/10
           hover:text-primary transition-all" >
            <ChevronRight />
          </button>

      </div>
    </div>
    </div>
    
    </div>
    </section>
  );
};
