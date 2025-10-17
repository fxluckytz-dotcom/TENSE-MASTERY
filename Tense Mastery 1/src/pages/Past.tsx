import { History, Play } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { useNavigate } from "react-router-dom";
import NeoButton from "@/components/NeoButton";

const Past = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <History className="w-16 h-16 mx-auto mb-6 text-primary glow-red pulse-glow" />
          <h1 className="text-5xl font-bold mb-4 text-glow">Past Tense</h1>
          <p className="text-xl text-muted-foreground">
            Talk about events that already happened
          </p>
        </div>

        <div className="space-y-8">
          {/* Simple Past */}
          <GlassCard className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-primary">Simple Past</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + Verb (past form / V2)</p>
                <p className="text-muted-foreground">Used for completed actions in the past</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">walked</span> to school yesterday.</li>
                  <li>✓ She <span className="text-primary font-semibold">played</span> tennis last week.</li>
                  <li>✓ They <span className="text-primary font-semibold">watched</span> a movie.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Past Continuous */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Past Continuous</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + was/were + Verb-ing</p>
                <p className="text-muted-foreground">Used for ongoing actions in the past</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">was studying</span> at 8 PM.</li>
                  <li>✓ She <span className="text-primary font-semibold">was reading</span> when I called.</li>
                  <li>✓ They <span className="text-primary font-semibold">were playing</span> football.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Past Perfect */}
          <GlassCard className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-3xl font-bold mb-6 text-primary">Past Perfect</h2>
            
            <div className="space-y-6">
              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Structure</h3>
                <p className="text-lg mb-2">Subject + had + Past Participle (V3)</p>
                <p className="text-muted-foreground">Used for actions completed before another past action</p>
              </div>

              <div className="neo-inset rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">Examples</h3>
                <ul className="space-y-2 text-lg">
                  <li>✓ I <span className="text-primary font-semibold">had finished</span> before he arrived.</li>
                  <li>✓ She <span className="text-primary font-semibold">had left</span> when I got there.</li>
                  <li>✓ They <span className="text-primary font-semibold">had eaten</span> already.</li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Practice CTA */}
          <div className="text-center pt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <NeoButton onClick={() => navigate("/game")} glow className="pulse-glow">
              <Play className="w-5 h-5 inline mr-2" />
              Practice Past Tense
            </NeoButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Past;
