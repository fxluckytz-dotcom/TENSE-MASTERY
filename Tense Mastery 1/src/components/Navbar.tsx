import { Link, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const links = [
    { path: "/", label: "Home" },
    { path: "/game", label: "Game" },
    { path: "/present", label: "Present" },
    { path: "/past", label: "Past" },
    { path: "/future", label: "Future" },
    { path: "/perfect", label: "Perfect" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-8 py-4 transition-smooth">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary glow-red" />
          <span className="font-bold text-foreground">Tense Mastery</span>
        </Link>
        
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-smooth relative ${
                location.pathname === link.path
                  ? "text-primary text-glow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
              {location.pathname === link.path && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary glow-red" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
