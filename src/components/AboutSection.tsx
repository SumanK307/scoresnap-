import { motion } from "framer-motion";
import { CheckCircle, Users, CalendarDays, ClipboardList, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  "Easy access to organized notes",
  "Previous year question papers",
  "Download syllabus instantly",
  "SGPA & CGPA calculators",
  "Saves hours of searching",
  "100% free for all students",
];

const academicLinks = [
  {
    title: "Exam Time Table",
    description: "Check your latest exam schedule and plan accordingly.",
    buttonText: "View Time Table",
    url: "https://rtu.ac.in/index/viewdata.php?page=Time-Table-BTech--B-Arch16",
    icon: ClipboardList,
  },
  {
    title: "Academic Calendar",
    description: "Stay updated with semester events and important dates.",
    buttonText: "View Calendar",
    url: "https://rtu.ac.in/index/viewdata.php?page=Academic-Calendar1",
    icon: CalendarDays,
  },
  {
    title: "RTU Results",
    description: "Check your Rajasthan Technical University results easily.",
    buttonText: "View Results",
    url: "https://rtu.sumsraj.com/Exam/Report/DownloadGradesheet.aspx",
    icon: GraduationCap,
  },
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

        {/* Useful Academic Links */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Useful Academic Links
          </h3>
          <p className="mt-3 text-muted-foreground font-body leading-relaxed max-w-3xl">
            ScoreSnap helps students stay updated with important academic resources. Access essential links like exam schedules, academic calendar, and results directly from here.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {academicLinks.map((link) => (
              <div
                key={link.title}
                className="bg-card rounded-2xl shadow-card p-6 flex flex-col items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <link.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground">{link.title}</h4>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{link.description}</p>
                <Button asChild className="mt-auto">
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.buttonText}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
