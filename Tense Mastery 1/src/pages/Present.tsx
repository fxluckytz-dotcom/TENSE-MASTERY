import { BookOpen, Play } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { useNavigate } from "react-router-dom";
import NeoButton from "@/components/NeoButton";

const Present = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <BookOpen className="w-16 h-16 mx-auto mb-6 text-primary glow-red pulse-glow" />
          <h1 className="text-5xl font-bold mb-4 text-glow">Present Tense</h1>
          <p className="text-xl text-muted-foreground">
            Master the foundations of English grammar
          </p>
        </div>

        <div className="space-y-8">
          {/* Simple Present */}
          <GlassCard className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-primary">Simple Present</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + Verb (base form) + (s/es for 3rd person)</p>
                <p className="text-muted-foreground">Used for habits, facts, and routines</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">work</span> every day.</li>
                  <li>✓ She <span className="text-primary font-semibold">plays</span> tennis.</li>
                  <li>✓ The sun <span className="text-primary font-semibold">rises</span> in the east.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Present Continuous */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Present Continuous</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + am/is/are + Verb-ing</p>
                <p className="text-muted-foreground">Used for actions happening now</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">am studying</span> right now.</li>
                  <li>✓ She <span className="text-primary font-semibold">is reading</span> a book.</li>
                  <li>✓ They <span className="text-primary font-semibold">are playing</span> outside.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Present Perfect */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Present Perfect</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + have/has + Past Participle (V3)</p>
                <p className="text-muted-foreground">Used for past actions with present relevance</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">have finished</span> my homework.</li>
                  <li>✓ She <span className="text-primary font-semibold">has visited</span> Paris.</li>
                  <li>✓ They <span className="text-primary font-semibold">have lived</span> here for 5 years.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Practice CTA */}
          <div className="text-center pt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <NeoButton onClick={() => navigate("/game")} glow className="pulse-glow">
              <Play className="w-5 h-5 inline mr-2" />
              Practice Present Tense
            </NeoButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Present;
