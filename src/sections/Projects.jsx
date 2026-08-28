import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { assetUrl } from "@/utils/assetUrl";

const projects = [
  {
    title: "FutureX Admin & Backend",
    description:
      "Backend infrastructure and admin panel for the FutureX educational platform, enabling content management, user tracking, and analytics for thousands of students with role-based access and real-time monitoring.",
    image: "projects/project1.png",
    tags: ["Node.js", "React.js", "MySQL", "JWT", "CI/CD"],
    link: "https://play.google.com/store/apps/details?id=com.inspireethiopia.net.futurexappversion2",
    github: "https://github.com/mintekoo",
  },
  {
    title: "Adinas Car Rent",
    description:
      "Backend and admin dashboard for managing vehicles, bookings, drivers, and users with role-based access and real-time fleet management.",
    image: "projects/project2.png",
    tags: ["Next.js", "Node.js", "MySQL", "REST APIs"],
    link: "https://adinascarrent.com/",
    github: "https://github.com/mintekoo",
  },
  {
    title: "AI Career Coach",
    description:
      "Full-stack AI-powered career coaching platform with dynamic onboarding, role-based routing, and serverless background tasks.",
    image: "projects/project3.png",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Clerk", "Inngest"],
    link: "https://ai-career-coach-snowy.vercel.app/",
    github: "https://github.com/mintekoo/Ai-Career-Coach",
  },
  {
    title: "Healthcare Patient Management",
    description:
      "Full-stack healthcare appointment system with real-time booking, SMS notifications, admin dashboard, and Appwrite backend integration.",
    image: "projects/project4.png",
    tags: ["Next.js", "TypeScript", "Appwrite", "Tailwind CSS"],
    link: "https://github.com/mintekoo/A-Healthcare-Hatient-Management-System",
    github: "https://github.com/mintekoo/A-Healthcare-Hatient-Management-System",
  },
  {
    title: "Realtime Chat Application",
    description:
      "Full-stack real-time chat app with dynamic messaging via Socket.io, JWT authentication, Zustand state management, and Cloudinary integration.",
    image: "projects/project1.png",
    tags: ["MongoDB", "Express", "React", "Socket.io", "JWT"],
    link: "https://github.com/mintekoo/Chat-App-MERN",
    github: "https://github.com/mintekoo/Chat-App-MERN",
  },
  {
    title: "E-Commerce Platform",
    description:
      "E-commerce website with user login, product listing, shopping cart, admin panel, and mobile-first responsive design with optimized backend.",
    image: "projects/project2.png",
    tags: ["Laravel", "Blade", "MySQL", "PHP"],
    link: "https://github.com/mintekoo/E-Commerce",
    github: "https://github.com/mintekoo/E-Commerce",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work — from educational platforms and fleet
            management systems to AI-powered tools and real-time applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={assetUrl(project.image)}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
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
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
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

        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <a
            href="https://github.com/mintekoo?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AnimatedBorderButton>
              View All Projects
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};
