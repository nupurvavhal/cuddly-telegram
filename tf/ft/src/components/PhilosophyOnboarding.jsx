import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Sparkles } from 'lucide-react';
import PageHeader from './PageHeader';

const PhilosophyOnboarding = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your FinTwin AI. Let's discover your financial philosophy. What matters more to you: freedom or luxury?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [philosophyProfile, setPhilosophyProfile] = useState(null);

  const questions = [
    {
      key: 'freedom_vs_luxury',
      question: "What matters more to you: freedom or luxury?",
      followUp: "Great! How would you describe your risk tolerance? (Conservative, Moderate, Aggressive)",
    },
    {
      key: 'risk_tolerance',
      question: "How would you describe your risk tolerance?",
      followUp: "What are your top 3 financial goals? (e.g., Early retirement, Travel, Home ownership)",
    },
    {
      key: 'goals',
      question: "What are your top 3 financial goals?",
      followUp: "Perfect! One last thing: What's your philosophy on spending? (e.g., 'Save first, spend later' or 'Experiences over things')",
    },
    {
      key: 'spending_philosophy',
      question: "What's your philosophy on spending?",
      followUp: null,
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setAnswers((prev) => ({
      ...prev,
      [questions[currentQuestionIndex].key]: input,
    }));

    const currentAnswer = input.toLowerCase();
    setInput('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        const nextQuestion = questions[currentQuestionIndex + 1];
        const aiMessage = {
          id: messages.length + 2,
          text: nextQuestion.question,
          sender: 'ai',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        // Generate philosophy profile
        const profile = generatePhilosophyProfile({
          ...answers,
          [questions[currentQuestionIndex].key]: currentAnswer,
        });

        setPhilosophyProfile(profile);
        const completionMessage = {
          id: messages.length + 2,
          text: `Perfect! I've created your Financial Philosophy Profile:\n\n${formatProfile(profile)}\n\nI'll use this to make autonomous decisions that align with your values.`,
          sender: 'ai',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, completionMessage]);
      }
      setIsTyping(false);
    }, 1500);
  };

  const generatePhilosophyProfile = (answers) => {
    const freedomLuxury = answers.freedom_vs_luxury?.toLowerCase() || '';
    const riskTolerance = answers.risk_tolerance?.toLowerCase() || '';
    const goals = answers.goals?.toLowerCase() || '';
    const spending = answers.spending_philosophy?.toLowerCase() || '';

    return {
      coreValue: freedomLuxury.includes('freedom') ? 'Freedom' : 'Luxury',
      riskTolerance: riskTolerance.includes('aggressive') ? 'Aggressive' :
        riskTolerance.includes('conservative') ? 'Conservative' : 'Moderate',
      primaryGoals: goals.split(',').slice(0, 3).map(g => g.trim()),
      spendingPhilosophy: spending || 'Balance',
      autonomyLevel: 'High',
      createdAt: new Date().toISOString(),
    };
  };

  const formatProfile = (profile) => {
    return `🎯 Core Value: ${profile.coreValue}
📊 Risk Tolerance: ${profile.riskTolerance}
🎯 Goals: ${profile.primaryGoals.join(', ')}
💭 Philosophy: ${profile.spendingPhilosophy}
🤖 Autonomy: ${profile.autonomyLevel}`;
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Philosophy Onboarding" subtitle="Teach me your values, and I'll make decisions that align with them" />

      <div className="flex flex-col items-center justify-center p-4">
        <div className="max-w-4xl w-full">

          {/* Chat Interface */}
          <div className="glass-card p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="text-primary" size={20} />
              <h2 className="text-xl font-semibold">Conversation</h2>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto mb-4 space-y-4 pr-2">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${message.sender === 'user'
                        ? 'bg-primary/20 text-white'
                        : 'bg-slate-900/50 text-gray-200'
                        }`}
                    >
                      <p className="whitespace-pre-line">{message.text}</p>
                      <p className="text-xs text-gray-400 mt-2">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-slate-900/50 rounded-lg p-4">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      />
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: '0.4s' }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your answer..."
                className="flex-1 px-4 py-3 bg-slate-900/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                disabled={isTyping || !!philosophyProfile}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping || !!philosophyProfile}
                className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          </div>

          {/* Philosophy Profile Display */}
          {philosophyProfile && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 border-2 border-success/30"
            >
              <h3 className="text-2xl font-bold text-success mb-4 flex items-center gap-2">
                <Sparkles size={24} />
                Your Financial Philosophy Profile
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Core Value</p>
                  <p className="text-lg font-semibold text-white">
                    {philosophyProfile.coreValue}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Risk Tolerance</p>
                  <p className="text-lg font-semibold text-white">
                    {philosophyProfile.riskTolerance}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-400 mb-1">Primary Goals</p>
                  <div className="flex flex-wrap gap-2">
                    {philosophyProfile.primaryGoals.map((goal, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm"
                      >
                        {goal}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-400 mb-1">Spending Philosophy</p>
                  <p className="text-lg font-semibold text-white">
                    {philosophyProfile.spendingPhilosophy}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-400">
                This profile will guide all autonomous financial decisions.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhilosophyOnboarding;

