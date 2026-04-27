/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  ChevronRight, 
  Copy, 
  Globe, 
  Mail, 
  RotateCcw, 
  ShieldAlert, 
  User, 
  Clock, 
  Layers, 
  TrendingUp,
  ExternalLink,
  Briefcase
} from 'lucide-react';
import { 
  POSCO_BLUE, 
  Language, 
  Situation, 
  Recipient, 
  Tone, 
  SITUATION_LABELS, 
  RECIPIENT_LABELS, 
  TONE_LABELS, 
  TEMPLATES 
} from './constants';

const GlassCard = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <div className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl ${className}`}>
    {children}
  </div>
);

const StepIndicator = ({ step, total }: { step: number; total: number }) => (
  <div className="flex gap-2 justify-center mb-8">
    {Array.from({ length: total }).map((_, i) => (
      <div 
        key={i} 
        className={`h-1.5 w-12 rounded-full transition-all duration-500 ${
          i + 1 <= step ? "bg-white/80" : "bg-white/20"
        }`} 
      />
    ))}
  </div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [step, setStep] = useState(1);
  const [situation, setSituation] = useState<Situation | null>(null);
  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = useMemo(() => {
    return {
      title: lang === 'ko' ? '거절 어시스턴트' : 'Elite Decline',
      subtitle: lang === 'ko' ? '관계는 유지하고, 의사는 선명하게.' : 'Stay clear, stay professional.',
      next: lang === 'ko' ? '다음' : 'Next',
      back: lang === 'ko' ? '이전' : 'Back',
      generate: lang === 'ko' ? '작성하기' : 'Generate',
      reset: lang === 'ko' ? '다시 만들기' : 'Reset',
      situationTitle: lang === 'ko' ? '어떤 상황인가요?' : 'What is the situation?',
      recipientTitle: lang === 'ko' ? '받는 사람은 누구인가요?' : 'Who is the recipient?',
      copy: lang === 'ko' ? '복사하기' : 'Copy Text',
      copied: lang === 'ko' ? '복사됨!' : 'Copied!',
      toneSelect: lang === 'ko' ? '톤 선택' : 'Select Tone'
    };
  }, [lang]);

  const toggleLang = () => setLang(l => l === 'ko' ? 'en' : 'ko');

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const icons: Record<Situation, any> = {
    budget: TrendingUp,
    schedule: Clock,
    scope: Layers,
    priority: ShieldAlert
  };

  const recipientIcons: Record<Recipient, any> = {
    client: ExternalLink,
    boss: Briefcase,
    colleague: User,
    partner: Globe
  };

  const currentResult = useMemo(() => {
    if (!situation || !recipient) return null;
    return TEMPLATES[lang][situation][recipient];
  }, [lang, situation, recipient]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0a0c] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Immersive Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-slate-800/20 blur-[100px]" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}
        />
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 lg:py-20 flex flex-col items-center">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-1">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: POSCO_BLUE }} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase opacity-50 px-2 border-l border-white/20">Elite Decline</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-medium tracking-tight mt-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            {t.title}
          </h1>
          <p className="text-white/40 mt-3 font-light text-lg">
            {t.subtitle}
          </p>
        </motion.header>

        {/* Global Controls */}
        <div className="fixed top-8 right-8 z-50">
          <button 
            onClick={toggleLang}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all backdrop-blur-md"
          >
            <Globe className="w-4 h-4 opacity-70" />
            <span className="text-xs font-medium">{lang === 'ko' ? 'English Version' : '한국어 버전'}</span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="w-full max-w-2xl min-h-[500px] flex items-center">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div 
                key="step-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <StepIndicator step={step} total={2} />
                
                {step === 1 ? (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-light text-center mb-10">{t.situationTitle}</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {(Object.keys(SITUATION_LABELS) as Situation[]).map((sit) => {
                        const Icon = icons[sit];
                        return (
                          <button
                            key={sit}
                            onClick={() => setSituation(sit)}
                            className={`group relative p-6 rounded-2xl border transition-all duration-400 flex flex-col items-center gap-4 ${
                              situation === sit 
                                ? "bg-white/10 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.1)]" 
                                : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10"
                            }`}
                          >
                            <div className={`p-4 rounded-full transition-all duration-400 ${situation === sit ? "bg-white text-black" : "bg-white/5 text-white/40 group-hover:bg-white/10 group-hover:text-white"}`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-medium">{SITUATION_LABELS[sit][lang]}</span>
                            {situation === sit && (
                              <motion.div layoutId="active-dot" className="absolute top-4 right-4"><Check className="w-4 h-4 text-white" /></motion.div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-light text-center mb-10">{t.recipientTitle}</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {(Object.keys(RECIPIENT_LABELS) as Recipient[]).map((rec) => {
                        const Icon = recipientIcons[rec];
                        return (
                          <button
                            key={rec}
                            onClick={() => setRecipient(rec)}
                            className={`group relative p-6 rounded-2xl border transition-all duration-400 flex flex-col items-center gap-4 ${
                              recipient === rec 
                                ? "bg-white/10 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.1)]" 
                                : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10"
                            }`}
                          >
                            <div className={`p-4 rounded-full transition-all duration-400 ${recipient === rec ? "bg-white text-black" : "bg-white/5 text-white/40 group-hover:bg-white/10 group-hover:text-white"}`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-medium">{RECIPIENT_LABELS[rec][lang]}</span>
                            {recipient === rec && (
                              <motion.div layoutId="active-dot-rec" className="absolute top-4 right-4"><Check className="w-4 h-4 text-white" /></motion.div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-12 flex justify-between items-center px-4">
                  <button 
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`text-sm tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2 ${step === 1 ? 'invisible' : ''}`}
                  >
                    <RotateCcw className="w-4 h-4" />
                    {t.back}
                  </button>
                  <button 
                    onClick={step === 2 ? () => setShowResult(true) : handleNext}
                    disabled={step === 1 ? !situation : !recipient}
                    className="group flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-[0.2em] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ backgroundColor: POSCO_BLUE }}
                  >
                    {step === 2 ? t.generate : t.next}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="result-view"
                initial={{ opacity: 0, rotateY: 180, scale: 0.8 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                className="w-full [perspective:1000px]"
              >
                <div className="mb-8 flex justify-center">
                  <div className="bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md flex">
                    {(['firm', 'soft', 'indirect'] as Tone[]).map((tValue) => (
                      <button
                        key={tValue}
                        onClick={() => setIsFlipped(fValue => !fValue)}
                        className="px-6 py-2 rounded-full text-xs font-semibold tracking-wider transition-all"
                        style={{ backgroundColor: tValue === (isFlipped ? 'soft' : 'firm') ? 'white' : 'transparent', color: tValue === (isFlipped ? 'soft' : 'firm') ? 'black' : 'white' }}
                      >
                        {TONE_LABELS[tValue][lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative h-[480px] w-full [perspective:1000px]">
                  <motion.div 
                    className="relative w-full h-full [transform-style:preserve-3d]"
                    style={{ transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)' }}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                  >
                    {/* Front: Firm/Tone 1 */}
                    <div 
                      className="absolute inset-0 w-full h-full [backface-visibility:hidden]"
                    >
                      <ResultCard 
                        tone="firm"
                        lang={lang}
                        template={currentResult?.firm}
                        onCopy={copyToClipboard}
                        copied={copied}
                        onReset={() => { setShowResult(false); setStep(1); setSituation(null); setRecipient(null); setIsFlipped(false); }}
                        resetLabel={t.reset}
                      />
                    </div>

                    {/* Back: Soft/Tone 2 */}
                    <div 
                      className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    >
                      <ResultCard 
                        tone="soft"
                        lang={lang}
                        template={currentResult?.soft}
                        onCopy={copyToClipboard}
                        copied={copied}
                        onReset={() => { setShowResult(false); setStep(1); setSituation(null); setRecipient(null); setIsFlipped(false); }}
                        resetLabel={t.reset}
                      />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="fixed bottom-8 w-full text-center pointer-events-none">
        <p className="text-[10px] font-mono uppercase tracking-[0.4em] opacity-20">
          Professional Decline Assistant | Refined Excellence
        </p>
      </footer>
    </div>
  );
}

function ResultCard({ 
  tone, 
  lang, 
  template, 
  onCopy, 
  copied, 
  onReset,
  resetLabel
}: { 
  tone: Tone; 
  lang: Language; 
  template?: any; 
  onCopy: (t: string) => void;
  copied: boolean;
  onReset: () => void;
  resetLabel: string;
}) {
  return (
    <GlassCard className="h-full p-8 flex flex-col">
      <div className="flex justify-between items-start mb-8">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-blue-400 block mb-1">Generated Draft</span>
          <h3 className="text-xl font-medium tracking-tight">
            {TONE_LABELS[tone][lang]} 톤
          </h3>
        </div>
        <Mail className="w-5 h-5 opacity-40" />
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-1">
          <label className="text-[10px] uppercase tracking-widest opacity-40">Subject</label>
          <p className="text-sm font-medium border-b border-white/10 pb-4">{template?.subject}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase tracking-widest opacity-40">Body</label>
          <p className="text-sm font-light leading-relaxed whitespace-pre-wrap">{template?.body}</p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/10 flex gap-4">
        <button 
          onClick={() => onCopy(`${template?.subject}\n\n${template?.body}`)}
          className="flex-1 flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-black font-semibold text-sm transition-all hover:bg-white/90"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? (lang === 'ko' ? '복사됨' : 'Copied') : (lang === 'ko' ? '메일 복사' : 'Copy Email')}
        </button>
        <button 
          onClick={onReset}
          className="px-6 py-3 rounded-xl border border-white/10 text-white/60 hover:bg-white/5 transition-all flex items-center gap-2 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          {resetLabel}
        </button>
      </div>
    </GlassCard>
  );
}

