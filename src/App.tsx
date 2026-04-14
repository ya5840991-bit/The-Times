import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Copy, Check, Loader2, Zap, Shield, Cpu } from 'lucide-react';
import { enhancePrompt } from './services/geminiService';

export default function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const handleEnhance = async () => {
    if (!input || input.trim().length < 5) {
      setError("Please enter a more detailed idea!");
      return;
    }

    setError(null);
    setIsEnhancing(true);
    setOutput('');

    try {
      const enhanced = await enhancePrompt(input);
      setOutput(enhanced);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10 relative">
      {/* Corner Elements */}
      <div className="absolute top-10 left-10 font-black text-xl tracking-tighter">P.PRO</div>
      <div className="absolute top-10 right-10 font-mono text-xs text-[#444] uppercase tracking-widest">
        LOC_US_EAST_01 // 2024
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="inline-block px-3 py-1 rounded-full border border-blue-500/40 font-mono text-[11px] uppercase tracking-[2px] text-[#2563EB] mb-4">
          Neural Prompt Engine v2.0
        </div>
        <h1 className="text-[72px] md:text-[112px] font-black leading-[0.9] tracking-[-4px] uppercase italic mb-3 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
          PromptPro AI
        </h1>
        <p className="text-[#888] text-lg max-w-[500px] mx-auto font-light leading-relaxed">
          Turn ambiguous ideas into high-performance engineering prompts with institutional-grade optimization.
        </p>
      </motion.div>

      {/* Main Tool */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-[800px] space-y-6"
      >
        <div className="input-card">
          <div className="flex justify-between items-center mb-3">
            <span className="label-technical">Input Layer / User Intent</span>
            {error && (
              <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider animate-pulse">
                {error}
              </span>
            )}
          </div>
          
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-black border border-[#333] rounded-[12px] p-5 text-white focus:ring-1 focus:ring-blue-600 focus:outline-none h-[140px] mb-6 transition-all placeholder:text-[#333] resize-none text-base leading-relaxed" 
            placeholder="Write a marketing email for a new organic coffee brand that targets young professionals in urban environments..."
          />
          
          <button 
            onClick={handleEnhance}
            disabled={isEnhancing}
            className="primary-button flex items-center justify-center gap-2 group"
          >
            {isEnhancing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="loading-dots uppercase tracking-widest text-sm">Analyzing intent...</span>
              </>
            ) : (
              <>
                <span className="uppercase tracking-widest text-sm">Enhance Prompt</span>
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              </>
            )}
          </button>

          {/* Output Area */}
          <AnimatePresence>
            {output && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 space-y-4 overflow-hidden"
              >
                <div className="flex justify-between items-end">
                  <label className="font-mono text-[10px] uppercase text-[#2563EB] tracking-widest">
                    Engine Output:
                  </label>
                  <AnimatePresence>
                    {copied && (
                      <motion.span 
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-[10px] text-green-400 font-bold uppercase tracking-widest"
                      >
                        Copied to clipboard!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                
                <div 
                  onClick={copyToClipboard}
                  className="group relative cursor-pointer bg-blue-500/5 hover:bg-blue-500/10 p-6 rounded-[12px] border border-blue-500/20 text-gray-200 leading-relaxed transition-colors"
                >
                  <div className="absolute top-2 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-blue-400" />}
                  </div>
                  <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                    {output}
                  </div>
                </div>
                <p className="text-center text-[10px] text-[#444] tracking-[0.2em] uppercase font-black">
                  CLICK BOX TO COPY PROMPT
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">
              3 <span className="text-[#2563EB]">/</span> 10
            </div>
            <div className="stat-label">Credits Remaining</div>
          </div>
          
          <div className="stat-item border-x border-[#222]">
            <div className="stat-value text-[#2563EB]">UNLIMITED</div>
            <div className="stat-label">Tier: Enterprise</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">
              GPT-4<span className="text-[#2563EB]">o</span>
            </div>
            <div className="stat-label">Current Engine</div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="mt-16 text-[#333] text-[10px] uppercase tracking-[0.3em] font-black">
        Powered by Google Gemini // Staff Level Optimization
      </footer>
    </div>
  );
}

