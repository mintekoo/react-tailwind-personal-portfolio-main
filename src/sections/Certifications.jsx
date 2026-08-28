import { Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const certifications = [
  {
    title: "Full Stack Web Development Certification",
    issuer: "Udemy",
    date: "2024",
    description:
      "Comprehensive full-stack development course covering front-end and back-end technologies including React, Node.js, and database management.",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Coursera",
    date: "Nov 2025",
    description:
      "Foundational knowledge in AI concepts, machine learning algorithms, and practical AI integration techniques.",
  },
  {
    title: "Git, GitHub and React JS Development",
    issuer: "Udemy",
    date: "Mar 2025",
    description:
      "Advanced version control workflows, React.js development, and collaborative project management using Git/GitHub.",
  },
  {
    title: "Certificate of Achievement – Hospitality Hackathon",
    issuer: "ALX Ethiopia",
    date: "Apr 2025",
    description:
      "Recognized for participating in Ethiopia's first Hospitality Hackathon, contributing innovative technology solutions through teamwork and problem-solving.",
  },
  {
    title: "IT Essentials Certification",
    issuer: "CISCO",
    date: "",
    description:
      "Foundational IT skills covering computer hardware, software, networking, and security essentials.",
  },
  {
    title: "Basics of Android Development",
    issuer: "Udacity",
    date: "",
    description:
      "Introduction to Android app development fundamentals and mobile application architecture.",
  },
];

export const Certifications = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % certifications.length);
  };

  const previous = () => {
    setActiveIdx(
      (prev) => (prev - 1 + certifications.length) % certifications.length
    );
  };

  return (
    <section id="certifications" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase animate-fade-in"
          >
            Honors & Awards
          </span>
          <h2
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 animate-fade-in 
          animation-delay-100 text-secondary-foreground"
          >
            Certifications &{" "}
            <span className="font-serif italic font-normal text-white">
              achievements.
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>

              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                {certifications[activeIdx].title}
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/20">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">
                    {certifications[activeIdx].issuer}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {certifications[activeIdx].date ||
                      "Professional Certification"}
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mt-6 text-sm leading-relaxed">
                {certifications[activeIdx].description}
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
                aria-label="Previous certification"
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {certifications.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Go to certification ${idx + 1}`}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                aria-label="Next certification"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
