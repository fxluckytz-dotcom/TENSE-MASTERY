import { Star, Play } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { useNavigate } from "react-router-dom";
import NeoButton from "@/components/NeoButton";

const Perfect = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <Star className="w-16 h-16 mx-auto mb-6 text-primary glow-red pulse-glow" />
          <h1 className="text-5xl font-bold mb-4 text-glow">Perfect Tenses</h1>
          <p className="text-xl text-muted-foreground">
            Master the perfect aspect across all time frames
          </p>
        </div>

        <div className="space-y-8">
          {/* Present Perfect */}
          <GlassCard className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-primary">Present Perfect</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + have/has + Past Participle (V3)</p>
                <p className="text-muted-foreground">Links past actions to present relevance</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">have completed</span> the task.</li>
                  <li>✓ She <span className="text-primary font-semibold">has visited</span> many countries.</li>
                  <li>✓ They <span className="text-primary font-semibold">have worked</span> here for 3 years.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Past Perfect */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Past Perfect</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + had + Past Participle (V3)</p>
                <p className="text-muted-foreground">Shows sequence of past events</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">had finished</span> before she arrived.</li>
                  <li>✓ She <span className="text-primary font-semibold">had already left</span> when I called.</li>
                  <li>✓ They <span className="text-primary font-semibold">had eaten</span> by the time we got there.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Future Perfect */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Future Perfect</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + will have + Past Participle (V3)</p>
                <p className="text-muted-foreground">Actions completed before a future time</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">will have finished</span> by tomorrow.</li>
                  <li>✓ She <span className="text-primary font-semibold">will have graduated</span> by 2026.</li>
                  <li>✓ They <span className="text-primary font-semibold">will have moved</span> by next month.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Practice CTA */}
          <div className="text-center pt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <NeoButton onClick={() => navigate("/game")} glow className="pulse-glow">
              <Play className="w-5 h-5 inline mr-2" />
              Practice Perfect Tenses
            </NeoButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfect;
