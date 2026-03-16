import { Zap } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/#home" },
  { label: "Resources", href: "/#resources" },
  { label: "Calculation", href: "/#calculation" },
  { label: "About", href: "/#about" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-foreground">
              <Zap className="h-5 w-5 text-primary" />
              ScoreSnap
            </div>
            <p className="mt-3 text-sm text-muted-foreground font-body">
              Helping RTU B.Tech students learn smarter.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">About</h4>
            <p className="text-sm text-muted-foreground font-body">
              ScoreSnap provides free study resources including notes, PYQs, and syllabus for RTU B.Tech students across all branches and semesters.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground font-body">
          © 2026 ScoreSnap. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
