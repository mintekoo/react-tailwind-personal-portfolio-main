import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Engineering maintainable, scalable solutions that stand the test of time.",
  },
  {
    icon: Rocket,
    title: "Full Stack",
    description:
      "Building end-to-end web applications with Laravel, React.js, and Node.js.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working in Agile teams with code reviews, Git workflows, and CI/CD pipelines.",
  },
  {
    icon: Lightbulb,
    title: "AI Integration",
    description:
      "Integrating OpenAI and modern APIs into backend systems for real-world impact.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Turning complex problems into
              <span className="font-serif italic font-normal text-white">
                {" "}
                production-ready software.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a passionate Full Stack Developer specializing in modern
                web technologies, scalable backend architecture, and AI
                integrations. I focus on building impactful, real-world products
                that solve meaningful problems.
              </p>
              <p>
                Currently at Abyssinia Software Technology, I develop and
                maintain full-stack applications using Laravel, React.js,
                Tailwind CSS, and Node.js — integrating AI services, managing
                database architectures, and deploying production-ready systems.
              </p>
              <p>
                I hold a Bachelor of Science in Computer Science from Jimma
                University and am committed to continuous learning through
                certifications, hackathons, and hands-on project development.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Clean code is not written — it is engineered."
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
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
