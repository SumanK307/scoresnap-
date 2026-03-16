import { ArrowRight, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ResourcesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="resources" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative bg-card rounded-2xl shadow-card overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left: content */}
            <div className="p-8 sm:p-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <FileText className="h-4 w-4" />
                Study Materials
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Download Study Resources
              </h2>
              <p className="mt-4 text-muted-foreground font-body leading-relaxed">
                Access notes, previous year questions, and syllabus for every RTU B.Tech branch and semester. Everything you need, organized in one place.
              </p>
              <button
                onClick={() => navigate("/resources")}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-card hover:shadow-card-hover active:scale-95 transition-all duration-200"
              >
                Explore Resources
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right: decorative */}
            <div className="hidden md:flex items-center justify-center p-12">
              <div className="relative w-full max-w-xs">
                {/* Abstract stacked cards illustration */}
                <div className="absolute -top-4 -left-4 w-48 h-32 bg-primary/10 rounded-2xl transform -rotate-6" />
                <div className="absolute top-2 left-2 w-48 h-32 bg-primary/20 rounded-2xl transform -rotate-3" />
                <div className="relative w-48 h-32 bg-primary rounded-2xl flex items-center justify-center shadow-card">
                  <FileText className="h-12 w-12 text-primary-foreground" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResourcesSection;
