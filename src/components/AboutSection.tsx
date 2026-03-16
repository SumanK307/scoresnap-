import { motion } from "framer-motion";
import { CheckCircle, Users } from "lucide-react";

const benefits = [
  "Easy access to organized notes",
  "Previous year question papers",
  "Download syllabus instantly",
  "SGPA & CGPA calculators",
  "Saves hours of searching",
  "100% free for all students",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Users className="h-4 w-4" />
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              What is ScoreSnap?
            </h2>
            <p className="mt-4 text-muted-foreground font-body leading-relaxed">
              ScoreSnap is a dedicated platform for RTU B.Tech students to access all their academic resources in one place. From notes and previous year papers to SGPA/CGPA calculators — we make exam preparation simpler, faster, and stress-free.
            </p>
            <p className="mt-3 text-muted-foreground font-body leading-relaxed">
              Our mission is to help every RTU student learn smarter by removing the friction of finding study materials.
            </p>
          </div>

          <div className="bg-card rounded-2xl shadow-card p-8">
            <h3 className="font-semibold text-foreground mb-6">Why students love ScoreSnap</h3>
            <div className="space-y-4">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground font-body">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
