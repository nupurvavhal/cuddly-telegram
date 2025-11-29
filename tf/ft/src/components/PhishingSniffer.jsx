import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle2, Search } from 'lucide-react';
import { phishingExamples } from '../data/mockData';
import PageHeader from './PageHeader';

const PhishingSniffer = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState([]);

  const analyzeText = (text) => {
    // Simulate AI analysis
    const lowerText = text.toLowerCase();
    let riskScore = 0;
    const indicators = [];

    // Check for urgency
    if (
      lowerText.includes('urgent') ||
      lowerText.includes('immediately') ||
      lowerText.includes('24 hours') ||
      lowerText.includes('suspended')
    ) {
      riskScore += 30;
      indicators.push('Urgency language detected');
    }

    // Check for suspicious URLs
    if (lowerText.includes('http://') || lowerText.match(/[a-z0-9]+\.(com|net|org)/)) {
      const urlMatch = lowerText.match(/(https?:\/\/[^\s]+)/);
      if (urlMatch && !urlMatch[0].includes('bank') && !urlMatch[0].includes('official')) {
        riskScore += 25;
        indicators.push('Suspicious URL detected');
      }
    }

    // Check for account threats
    if (
      lowerText.includes('account') &&
      (lowerText.includes('suspend') || lowerText.includes('close') || lowerText.includes('verify'))
    ) {
      riskScore += 20;
      indicators.push('Account suspension threat');
    }

    // Check for prizes/rewards
    if (
      lowerText.includes('won') ||
      lowerText.includes('prize') ||
      lowerText.includes('congratulations') ||
      lowerText.includes('claim')
    ) {
      riskScore += 25;
      indicators.push('Too good to be true offer');
    }

    // Check for personal info requests
    if (
      lowerText.includes('password') ||
      lowerText.includes('pin') ||
      lowerText.includes('ssn') ||
      lowerText.includes('verify your')
    ) {
      riskScore += 20;
      indicators.push('Request for sensitive information');
    }

    // Check for generic greetings
    if (lowerText.includes('dear customer') || lowerText.includes('dear user')) {
      riskScore += 10;
      indicators.push('Generic greeting (not personalized)');
    }

    riskScore = Math.min(riskScore, 100);

    return {
      riskScore,
      verdict: riskScore >= 70 ? 'high_risk' : riskScore >= 40 ? 'medium_risk' : 'low_risk',
      indicators: indicators.length > 0 ? indicators : ['No obvious red flags detected'],
    };
  };

  const handleAnalyze = () => {
    if (!input.trim()) return;

    setIsAnalyzing(true);

    // Simulate API call delay
    setTimeout(() => {
      const analysis = analyzeText(input);
      const newResult = {
        text: input,
        ...analysis,
        timestamp: new Date(),
      };
      setResult(newResult);
      setHistory((prev) => [newResult, ...prev].slice(0, 5));
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleExample = (example) => {
    setInput(example.text);
  };

  const getVerdictColor = (verdict) => {
    switch (verdict) {
      case 'high_risk':
        return 'text-danger';
      case 'medium_risk':
        return 'text-yellow-500';
      default:
        return 'text-success';
    }
  };

  const getVerdictBg = (verdict) => {
    switch (verdict) {
      case 'high_risk':
        return 'bg-danger/10 border-danger/30';
      case 'medium_risk':
        return 'bg-yellow-500/10 border-yellow-500/30';
      default:
        return 'bg-success/10 border-success/30';
    }
  };

  const getVerdictText = (verdict) => {
    switch (verdict) {
      case 'high_risk':
        return 'HIGH RISK - Likely Phishing';
      case 'medium_risk':
        return 'MEDIUM RISK - Exercise Caution';
      default:
        return 'LOW RISK - Appears Safe';
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Phishing Sniffer" subtitle="AI-powered analysis of suspicious texts and emails" />

      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto">

          {/* Input Section */}
          <div className="glass-card p-6 mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Paste suspicious text or email
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste the suspicious message here..."
              className="w-full h-32 px-4 py-3 bg-slate-900/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary transition-colors resize-none"
            />
            <button
              onClick={handleAnalyze}
              disabled={!input.trim() || isAnalyzing}
              className="btn-primary w-full mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Search size={20} />
                  </motion.div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Search size={20} />
                  Analyze Message
                </>
              )}
            </button>
          </div>

          {/* Result */}
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`glass-card p-6 mb-6 border-2 ${getVerdictBg(result.verdict)}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold">Analysis Result</h2>
                {result.verdict === 'high_risk' ? (
                  <AlertTriangle size={32} className="text-danger" />
                ) : result.verdict === 'medium_risk' ? (
                  <AlertTriangle size={32} className="text-yellow-500" />
                ) : (
                  <CheckCircle2 size={32} className="text-success" />
                )}
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-400 mb-2">Risk Score</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${result.riskScore >= 70
                        ? 'bg-danger'
                        : result.riskScore >= 40
                          ? 'bg-yellow-500'
                          : 'bg-success'
                        }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${result.riskScore}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className={`font-mono text-2xl font-bold ${getVerdictColor(result.verdict)}`}>
                    {result.riskScore}/100
                  </span>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${getVerdictBg(result.verdict)} mb-4`}>
                <p className={`font-semibold text-lg ${getVerdictColor(result.verdict)} mb-2`}>
                  Verdict: {getVerdictText(result.verdict)}
                </p>
                <p className="text-sm text-gray-300">{result.text}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-300 mb-2">Detected Indicators:</p>
                <ul className="space-y-2">
                  {result.indicators.map((indicator, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                      <AlertTriangle size={16} className="text-danger flex-shrink-0 mt-0.5" />
                      <span>{indicator}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* Example Messages */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4">Try Example Messages</h3>
            <div className="space-y-3">
              {phishingExamples.map((example) => (
                <button
                  key={example.id}
                  onClick={() => handleExample(example)}
                  className="w-full text-left p-3 bg-slate-900/30 rounded-lg border border-white/5 hover:border-primary/30 transition-colors"
                >
                  <p className="text-sm text-gray-300 line-clamp-2">{example.text}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Risk Score: {example.riskScore}/100
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="mt-6 glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Analyses</h3>
              <div className="space-y-2">
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-900/30 rounded-lg flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <p className="text-sm text-gray-300 line-clamp-1">{item.text}</p>
                      <p className="text-xs text-gray-500">
                        {item.timestamp.toLocaleString()}
                      </p>
                    </div>
                    <span className={`font-mono font-semibold ${getVerdictColor(item.verdict)}`}>
                      {item.riskScore}/100
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhishingSniffer;

