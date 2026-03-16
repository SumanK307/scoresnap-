import { motion } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap, Layers } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <GraduationCap className="h-4 w-4" />
              Built for RTU B.Tech Students
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            Your RTU resources,{" "}
            <span className="text-primary">organized.</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto font-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            Download notes, PYQs, and syllabus for all B.Tech branches. Calculate your SGPA & CGPA instantly. Fast, free, and built for students.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <a
              href="#resources"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-card hover:shadow-card-hover active:scale-95 transition-all duration-200"
            >
              Explore Resources
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#calculation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm hover:bg-accent active:scale-95 transition-all duration-200"
            >
              Calculate SGPA
            </a>
          </motion.div>
        </div>

        {/* Feature cards */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          {[
            {
              icon: BookOpen,
              title: "Download Notes",
              desc: "Access curated notes for every subject across all semesters.",
            },
            {
              icon: Layers,
              title: "Previous Year Questions",
              desc: "Practice with real exam papers to ace your RTU exams.",
            },
            {
              icon: GraduationCap,
              title: "SGPA & CGPA Calculator",
              desc: "Instantly calculate your semester and cumulative GPA.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="group relative flex flex-col items-start p-6 bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200"
            >
              <div className="mb-4 p-3 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground font-body">{f.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
