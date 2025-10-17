import { Rocket, Play } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { useNavigate } from "react-router-dom";
import NeoButton from "@/components/NeoButton";

const Future = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <Rocket className="w-16 h-16 mx-auto mb-6 text-primary glow-red pulse-glow" />
          <h1 className="text-5xl font-bold mb-4 text-glow">Future Tense</h1>
          <p className="text-xl text-muted-foreground">
            Express plans and predictions about the future
          </p>
        </div>

        <div className="space-y-8">
          {/* Simple Future */}
          <GlassCard className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-primary">Simple Future</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + will + Verb (base form)</p>
                <p className="text-muted-foreground">Used for predictions and spontaneous decisions</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">will study</span> tomorrow.</li>
                  <li>✓ She <span className="text-primary font-semibold">will call</span> you later.</li>
                  <li>✓ They <span className="text-primary font-semibold">will arrive</span> soon.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Future Continuous */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Future Continuous</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + will be + Verb-ing</p>
                <p className="text-muted-foreground">Used for ongoing actions in the future</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">will be studying</span> at 8 PM.</li>
                  <li>✓ She <span className="text-primary font-semibold">will be working</span> tomorrow.</li>
                  <li>✓ They <span className="text-primary font-semibold">will be traveling</span> next week.</li>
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
                <p className="text-muted-foreground">Used for actions that will be completed by a future time</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">will have finished</span> by 5 PM.</li>
                  <li>✓ She <span className="text-primary font-semibold">will have graduated</span> next year.</li>
                  <li>✓ They <span className="text-primary font-semibold">will have arrived</span> by then.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Practice CTA */}
          <div className="text-center pt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <NeoButton onClick={() => navigate("/game")} glow className="pulse-glow">
              <Play className="w-5 h-5 inline mr-2" />
              Practice Future Tense
            </NeoButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Future;
