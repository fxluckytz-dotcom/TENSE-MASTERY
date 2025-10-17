import { useState, useEffect } from "react";
import { Check, X, Trophy, BarChart3 } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import NeoButton from "@/components/NeoButton";
import { toast } from "sonner";
import { questionBank, shuffleQuestions, type Question } from "@/data/questionBank";

const Game = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  useEffect(() => {
    setQuestions(shuffleQuestions(questionBank));
  }, []);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || questions.length === 0) return;

    setSelectedAnswer(index);
    setTotalAnswered(totalAnswered + 1);
    const isCorrect = index === questions[currentQuestionIndex].correct;

    if (isCorrect) {
      setScore(score + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
      
      if (newStreak >= 5) {
        toast.success(`🔥 ${newStreak} in a row! 🔥`, {
          description: `Amazing streak! Keep it going!`,
        });
      } else {
        toast.success("Correct! 🎉", {
          description: `That's the right answer for ${questions[currentQuestionIndex].tense}`,
        });
      }
    } else {
      setStreak(0);
      toast.error("Not quite right", {
        description: "Try the next one!",
      });
    }

    setTimeout(() => {
      // Move to next question or reshuffle if at end
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setQuestions(shuffleQuestions(questionBank));
        setCurrentQuestionIndex(0);
      }
      setSelectedAnswer(null);
    }, 2000);
  };

  const handleStopGame = () => {
    setShowResults(true);
  };

  const handleContinue = () => {
    setShowResults(false);
  };

  const restartGame = () => {
    setQuestions(shuffleQuestions(questionBank));
    setCurrentQuestionIndex(0);
    setScore(0);
    setTotalAnswered(0);
    setSelectedAnswer(null);
    setShowResults(false);
    setStreak(0);
    setBestStreak(0);
  };

  if (showResults) {
    const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
    
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
        <GlassCard className="max-w-2xl w-full text-center animate-fade-in">
          <BarChart3 className="w-20 h-20 mx-auto mb-6 text-primary glow-red pulse-glow" />
          <h2 className="text-4xl font-bold mb-6">Your Stats</h2>
          
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="neo rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Answered</p>
              <p className="text-4xl font-bold text-primary text-glow">{totalAnswered}</p>
            </div>
            <div className="neo rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-2">Correct Answers</p>
              <p className="text-4xl font-bold text-primary text-glow">{score}</p>
            </div>
            <div className="neo rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-2">Accuracy</p>
              <p className="text-4xl font-bold text-primary text-glow">{accuracy}%</p>
            </div>
            <div className="neo rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-2">Best Streak</p>
              <p className="text-4xl font-bold text-primary text-glow">{bestStreak}</p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <NeoButton onClick={handleContinue} glow>
              Continue Playing
            </NeoButton>
            <NeoButton onClick={restartGame}>
              Start Fresh
            </NeoButton>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
        <GlassCard className="max-w-2xl w-full text-center">
          <p className="text-xl">Loading questions...</p>
        </GlassCard>
      </div>
    );
  }

  const question = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Stats Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4 items-center">
              <span className="text-sm text-muted-foreground">
                Question #{totalAnswered + 1}
              </span>
              <span className="text-sm text-primary font-semibold">
                Score: {score} / {totalAnswered}
              </span>
              {streak > 0 && (
                <span className="text-sm text-primary font-semibold glow-red">
                  🔥 Streak: {streak}
                </span>
              )}
            </div>
            <NeoButton onClick={handleStopGame} className="text-sm px-4 py-2">
              See Results
            </NeoButton>
          </div>
        </div>

        {/* Question Card */}
        <GlassCard className="mb-8 animate-fade-in">
          <div className="mb-4">
            <span className="text-xs text-primary font-semibold px-3 py-1 rounded-full glass">
              {question.tense}
            </span>
          </div>
          <h2 className="text-3xl font-semibold mb-8">{question.question}</h2>

          <div className="grid gap-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`neo rounded-xl p-6 text-left transition-smooth hover:neo-inset
                  ${selectedAnswer === index
                    ? index === question.correct
                      ? "border-2 border-primary glow-red"
                      : "border-2 border-destructive"
                    : ""
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{option}</span>
                  {selectedAnswer === index && (
                    index === question.correct ? (
                      <Check className="w-6 h-6 text-primary glow-red" />
                    ) : (
                      <X className="w-6 h-6 text-destructive" />
                    )
                  )}
                </div>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Game;
