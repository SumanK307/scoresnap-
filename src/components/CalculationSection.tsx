import { Calculator, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const calculators = [
  {
    title: "SGPA Calculator",
    desc: "Calculate your Semester Grade Point Average quickly and accurately.",
    link: "#", // Will be updated with actual link
  },
  {
    title: "CGPA Calculator",
    desc: "Compute your Cumulative Grade Point Average across all semesters.",
    link: "#", // Will be updated with actual link
  },
];

const CalculationSection = () => {
  return (
    <section id="calculation" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Calculator className="h-4 w-4" />
            GPA Tools
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Calculate Your GPA
          </h2>
          <p className="mt-4 text-muted-foreground font-body max-w-xl mx-auto">
            Instantly compute your SGPA and CGPA with our easy-to-use calculators.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
        >
          {calculators.map((calc, i) => (
            <div
              key={i}
              className="group flex flex-col p-8 bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200"
            >
              <div className="mb-4 p-3 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200 w-fit">
                <Calculator className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{calc.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground font-body flex-1">{calc.desc}</p>
              <a
                href={calc.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm active:scale-95 transition-all duration-200 w-fit"
              >
                Open Calculator
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CalculationSection;
