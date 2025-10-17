import { useNavigate } from "react-router-dom";
import { Clock, BookOpen, Gamepad2, Sparkles } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import NeoButton from "@/components/NeoButton";
import logoImage from "@/assets/tense-mastery-logo.png";

const tenseFormulas = [
  {
    title: "Present Tense",
    icon: Clock,
    formulas: [
      { name: "Simple Present", formula: "Subject + V1 (s/es)", example: "I play / He plays" },
      { name: "Present Continuous", formula: "Subject + am/is/are + V-ing", example: "I am playing" },
      { name: "Present Perfect", formula: "Subject + has/have + V3", example: "I have played" },
    ],
  },
  {
    title: "Past Tense",
    icon: BookOpen,
    formulas: [
      { name: "Simple Past", formula: "Subject + V2", example: "I played" },
      { name: "Past Continuous", formula: "Subject + was/were + V-ing", example: "I was playing" },
      { name: "Past Perfect", formula: "Subject + had + V3", example: "I had played" },
    ],
  },
  {
    title: "Future Tense",
    icon: Gamepad2,
    formulas: [
      { name: "Simple Future", formula: "Subject + will + V1", example: "I will play" },
      { name: "Future Continuous", formula: "Subject + will be + V-ing", example: "I will be playing" },
      { name: "Future Perfect", formula: "Subject + will have + V3", example: "I will have played" },
    ],
  },
  {
    title: "Perfect Tense",
    icon: Sparkles,
    formulas: [
      { name: "Present Perfect", formula: "Subject + has/have + V3", example: "I have played" },
      { name: "Past Perfect", formula: "Subject + had + V3", example: "I had played" },
      { name: "Future Perfect", formula: "Subject + will have + V3", example: "I will have played" },
    ],
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center mb-32 animate-fade-in">
        <div className="mb-12 float">
          <img 
            src={logoImage} 
            alt="Tense Mastery Logo" 
            className="w-full max-w-4xl mx-auto rounded-3xl glow-red-strong"
          />
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-6 text-glow">
          Tense Mastery
        </h1>
        
        <p className="text-2xl text-muted-foreground mb-12 font-light">
          Play. Learn. Master English Tenses.
        </p>
        
        <NeoButton 
          onClick={() => navigate("/game")}
          glow
          className="text-xl px-12 py-6 pulse-glow"
        >
          Start Game
        </NeoButton>
      </section>

      {/* Formula Sheet Section */}
      <section className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary text-glow">
          Tense Formula Sheet
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {tenseFormulas.map((tense, idx) => {
            const Icon = tense.icon;
            return (
              <GlassCard 
                key={idx}
                className="animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Icon className="w-8 h-8 text-primary glow-red" />
                  <h3 className="text-2xl font-semibold">{tense.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {tense.formulas.map((formula, fIdx) => (
                    <div 
                      key={fIdx}
                      className="neo-inset rounded-xl p-4"
                    >
                      <h4 className="font-semibold text-primary mb-2">{formula.name}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{formula.formula}</p>
                      <p className="text-sm italic">Example: {formula.example}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
