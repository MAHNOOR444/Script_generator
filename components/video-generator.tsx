'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Copy, RotateCcw, Film, Zap } from 'lucide-react';

export function VideoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(30);
  const [style, setStyle] = useState('cinematic');
  const [tone, setTone] = useState('dramatic');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');
  const [copied, setCopied] = useState(false);
  const scriptRef = useRef<HTMLDivElement>(null);

  const styles = ['cinematic', 'minimalist', 'animated', 'documentary', 'comedy'];
  const tones = ['dramatic', 'inspiring', 'entertaining', 'professional', 'humorous'];

  const generateScript = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setScript('');

    // Simulate slight delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const templates: Record<string, Record<string, string>> = {
      cinematic: {
        dramatic: `SCENE 1: OPENING ESTABLISHMENT
Duration: 3s
Visual: Cinematic fade from black. Misty landscape with dramatic backlit lighting, golden hour sun
Dialogue/Narration: "Every journey begins with a single choice."
Animation/Effects: Slow zoom, lens flare, color grading (cool to warm gradient)
Sound/Music: Orchestral strings with building tension, subtle ambient sounds

SCENE 2: INTRODUCTION OF SUBJECT
Duration: 5s
Visual: Close-up reveal from shadows, product/subject emerges with spotlight effect
Dialogue/Narration: "Introducing the future of [your concept]"
Animation/Effects: Rack focus, 3D camera movement, particle effects
Sound/Music: Dramatic crescendo, supporting strings

SCENE 3: KEY BENEFITS SHOWCASE
Duration: 6s
Visual: Split-screen showing 3 major features with individual spotlight reveals
Dialogue/Narration: "Power. Innovation. Excellence."
Animation/Effects: Kinetic typography, smooth wipe transitions, 3D rotations
Sound/Music: Synchronized drum hits with visuals

SCENE 4: TRANSFORMATION MOMENT
Duration: 4s
Visual: Dynamic transformation sequence with cinematic color grading
Dialogue/Narration: "Experience the revolution"
Animation/Effects: Morphing transitions, bloom effects, subtle parallax
Sound/Music: Epic orchestral swell

SCENE 5: CALL TO ACTION
Duration: 2s
Visual: Subject centered against premium minimalist background
Dialogue/Narration: "Your story starts now"
Animation/Effects: Spotlight, fade to brand color, logo reveal
Sound/Music: Final powerful chord`,

        inspiring: `SCENE 1: VISION OPENING
Duration: 3s
Visual: Time-lapse sunrise over mountains, natural light progression
Dialogue/Narration: "Dreams are built, not born."
Animation/Effects: Time-lapse, warm golden grading, soft focus
Sound/Music: Uplifting acoustic guitar opening

SCENE 2: HUMAN CONNECTION
Duration: 5s
Visual: Montage of diverse people working, learning, achieving
Dialogue/Narration: "We believe in empowering human potential."
Animation/Effects: Smooth cuts, real moments, inspirational color palette
Sound/Music: Building strings and hopeful instruments

SCENE 3: SOLUTION IN ACTION
Duration: 6s
Visual: Your product/service helping real people accomplish goals
Dialogue/Narration: "With innovation and heart, anything is possible."
Animation/Effects: Documentary style, authentic moments, warm lighting
Sound/Music: Motivational tempo with powerful drums

SCENE 4: IMPACT DEMONSTRATION
Duration: 4s
Visual: Before/after comparison showing tangible results
Dialogue/Narration: "Join thousands already transforming their lives."
Animation/Effects: Side-by-side comparison, smooth revealing transitions
Sound/Music: Uplifting climax building to crescendo

SCENE 5: MOVEMENT START
Duration: 2s
Visual: Community celebrating, looking forward together
Dialogue/Narration: "Let's change the world together."
Animation/Effects: Fade out, inspirational final frame, call to action
Sound/Music: Final emotional and powerful chord`,
      },
      animated: {
        entertaining: `SCENE 1: CHARACTER INTRO
Duration: 3s
Visual: Bright animated character bursts onto screen with playful bounce
Dialogue/Narration: "Hey there, ready for something AWESOME?"
Animation/Effects: Pop-in animations, playful wobble, bright vibrant colors
Sound/Music: Upbeat energetic electronic music with fun sounds

SCENE 2: SIDEKICK REVEAL
Duration: 4s
Visual: Additional animated characters appear with personality animations
Dialogue/Narration: "Meet my crew - they're kinda amazing!"
Animation/Effects: Wiggle animations, particle effects, speech bubbles, exaggeration
Sound/Music: Playful synth melodies, comedic sound effects

SCENE 3: ACTION ADVENTURE
Duration: 5s
Visual: Fast-paced animated action with dynamic movements and effects
Dialogue/Narration: "Things get CRAZY when we work together!"
Animation/Effects: Quick cuts, whoosh effects, explosion animations, rotation
Sound/Music: High-energy electronic dance music, action sound effects

SCENE 4: HEARTFELT MOMENT
Duration: 4s
Visual: Touching scene between characters, slower emotional animation
Dialogue/Narration: "But there's something special that brings us together..."
Animation/Effects: Slow-motion, warm lighting, gentle animations, close-ups
Sound/Music: Sweet emotional instrumental, sincere moment

SCENE 5: EPIC CELEBRATION
Duration: 3s
Visual: All characters celebrate together in explosion of confetti and effects
Dialogue/Narration: "Join us on this adventure!"
Animation/Effects: Confetti burst, sparkles, rainbow effects, celebration dance
Sound/Music: Triumphant finale with cheering sounds`,

        humorous: `SCENE 1: COMEDIC SETUP
Duration: 3s
Visual: Animated character in absurd situation, bright cartoony style
Dialogue/Narration: "So... this one time was WEIRD..."
Animation/Effects: Comic-style captions, crash sound effects, exaggerated expressions
Sound/Music: Playful comedic background music, laugh track building

SCENE 2: ESCALATION OF CHAOS
Duration: 4s
Visual: Situation gets increasingly ridiculous with visual gags
Dialogue/Narration: "And then things got REALLY weird..."
Animation/Effects: Exaggerated reactions, comic timing, sight gags, chaos effects
Sound/Music: Building comedic tension with comedic sounds

SCENE 3: SUSPENSE BUILD
Duration: 3s
Visual: All elements converging toward hilarious moment
Dialogue/Narration: "You won't believe what happened next..."
Animation/Effects: Suspenseful pause, dramatic tension, focus tightening
Sound/Music: Dramatic pause, drum roll effect, tension building

SCENE 4: PUNCHLINE DELIVERY
Duration: 3s
Visual: Hilarious payoff with unexpected comedy twist
Dialogue/Narration: "[Epic funny reveal or joke]"
Animation/Effects: Comedic explosion, laughter track, celebration moment
Sound/Music: Comedic chord stab, laughter effects, celebration sounds

SCENE 5: PRODUCT TIE-IN
Duration: 2s
Visual: Smoothly transition to product with funny connection to story
Dialogue/Narration: "But seriously, you NEED this!"
Animation/Effects: Smooth wipe transition, confident reveal, fun celebration
Sound/Music: Upbeat fun finale`,
      },
      documentary: {
        professional: `SCENE 1: CONTEXT ESTABLISHMENT
Duration: 4s
Visual: Real footage of subject, environment, or industry context
Dialogue/Narration: "For decades, innovation has defined success."
Animation/Effects: Documentary color grading, natural transitions, authentic feel
Sound/Music: Subtle professional background score, non-intrusive

SCENE 2: EXPERT PERSPECTIVE
Duration: 5s
Visual: Interview setup or B-roll showing work process and expertise
Dialogue/Narration: "Industry leaders recognize the critical importance of adaptation."
Animation/Effects: Lower third graphics with credentials, professional setup
Sound/Music: Neutral professional instrumental, building confidence

SCENE 3: DATA & INSIGHTS
Duration: 5s
Visual: Infographics, charts, statistics, and data visualizations
Dialogue/Narration: "The evidence is clear: 87% efficiency improvement reported."
Animation/Effects: Data animations, chart reveals, smooth transitions
Sound/Music: Building instrumental with analytical tone

SCENE 4: REAL WORLD RESULTS
Duration: 5s
Visual: Case studies showing actual applications and measurable results
Dialogue/Narration: "Organizations worldwide have achieved breakthrough results."
Animation/Effects: Before/after comparisons, timeline graphics, proof points
Sound/Music: Inspirational documentary score with confidence

SCENE 5: FORWARD OUTLOOK
Duration: 3s
Visual: Forward-looking imagery calling audience to action
Dialogue/Narration: "The future belongs to those ready to innovate. Are you?"
Animation/Effects: Fade to contact info, professional call to action
Sound/Music: Resolving final chord, powerful conclusion`,
      },
      minimalist: {
        professional: `SCENE 1: CLEAN OPENING
Duration: 2s
Visual: Single minimalist element on solid background, perfect geometry
Dialogue/Narration: "Sometimes simple is powerful."
Animation/Effects: Fade in, subtle scale, clean typography
Sound/Music: Single clear musical note, minimal sound design

SCENE 2: CONCEPT REVEAL
Duration: 4s
Visual: Text and icon appear with elegant spacing and alignment
Dialogue/Narration: "Three core values define us: clarity, quality, excellence."
Animation/Effects: Slide in animations, perfect spacing, professional typography
Sound/Music: Elegant instrumental, minimalist approach

SCENE 3: FEATURE DISPLAY
Duration: 4s
Visual: Each feature shown individually with maximum whitespace
Dialogue/Narration: "Designed for simplicity. Built for impact."
Animation/Effects: Staggered reveals, breathing room, iconic representation
Sound/Music: Clean musical progression, sparse and intentional

SCENE 4: VISUAL HIERARCHY
Duration: 3s
Visual: Brand colors used strategically, perfect composition
Dialogue/Narration: "Every element serves a purpose."
Animation/Effects: Smooth transitions, clean cuts, professional reveal
Sound/Music: Building to crescendo with minimalist approach

SCENE 5: FINAL CALL
Duration: 2s
Visual: Single powerful statement with clear action
Dialogue/Narration: "Join the revolution of simple innovation."
Animation/Effects: Fade to brand, icon reveal, perfect balance
Sound/Music: Final clear note, impactful ending`,
      },
    };

    const scriptTemplates = templates[style] || templates.cinematic;
    const selectedScript = scriptTemplates[tone] || Object.values(scriptTemplates)[0];

    // Stream text character by character for effect
    const header = `🎬 VIDEO SCRIPT - ${prompt}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nDuration: ${duration}s | Style: ${style} | Tone: ${tone}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    const fullText = header + selectedScript;

    for (let i = 0; i < fullText.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 3));
      setScript((prev) => prev + fullText[i]);
    }

    setLoading(false);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadScript = () => {
    const element = document.createElement('a');
    const file = new Blob([script], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `video-script-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const reset = () => {
    setPrompt('');
    setScript('');
    setDuration(30);
    setStyle('cinematic');
    setTone('dramatic');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Film className="w-10 h-10 text-cyan-400" />
            <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              AI Video Creator
            </h1>
            <Film className="w-10 h-10 text-violet-400" />
          </div>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">Generate stunning video scripts instantly powered by advanced AI</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-8 space-y-6 shadow-2xl">
              {/* Prompt Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-100 mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  Video Concept
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your video idea... (e.g., 'A product launch video for an AI app')"
                  className="w-full h-28 bg-slate-900/40 border border-cyan-500/20 rounded-xl p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 resize-none transition-all"
                />
              </div>

              {/* Duration */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-slate-100">Duration</label>
                  <span className="text-2xl font-bold text-cyan-400">{duration}s</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="120"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-900/40 rounded-full appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>15s</span>
                  <span>120s</span>
                </div>
              </div>

              {/* Style */}
              <div>
                <label className="block text-sm font-semibold text-slate-100 mb-3">
                  Visual Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {styles.map((s) => (
                    <motion.button
                      key={s}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStyle(s)}
                      className={`py-3 px-3 rounded-lg text-sm font-medium transition-all ${
                        style === s
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                          : 'bg-slate-900/40 text-slate-300 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-slate-900/60'
                      }`}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-sm font-semibold text-slate-100 mb-3">
                  Tone & Mood
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {tones.map((t) => (
                    <motion.button
                      key={t}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setTone(t)}
                      className={`py-3 px-3 rounded-lg text-sm font-medium transition-all ${
                        tone === t
                          ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg shadow-violet-500/50'
                          : 'bg-slate-900/40 text-slate-300 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-slate-900/60'
                      }`}
                    >
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <motion.button
                whileHover={!loading && prompt.trim() ? { scale: 1.03 } : {}}
                whileTap={!loading && prompt.trim() ? { scale: 0.97 } : {}}
                onClick={generateScript}
                disabled={loading || !prompt.trim()}
                className="w-full py-4 px-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 hover:from-cyan-600 hover:via-blue-600 hover:to-violet-600 disabled:from-slate-600 disabled:via-slate-600 disabled:to-slate-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/50 disabled:shadow-none text-lg"
              >
                {loading ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="text-xl"
                    >
                      ✨
                    </motion.span>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Script
                  </>
                )}
              </motion.button>

              {script && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={reset}
                  whileHover={{ scale: 1.02 }}
                  className="w-full py-3 px-4 bg-slate-900/40 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-slate-900/60 text-slate-300 font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Script Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className=""
          >
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl border border-violet-500/20 rounded-2xl p-8 h-full min-h-[600px] flex flex-col shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-100">Your Script</h2>
                {script && (
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={copyToClipboard}
                      className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/40 hover:to-blue-500/40 border border-cyan-500/30 hover:border-cyan-500/50 rounded-lg text-cyan-300 transition-all"
                      title="Copy to clipboard"
                    >
                      <Copy className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={downloadScript}
                      className="p-3 bg-gradient-to-r from-violet-500/20 to-purple-500/20 hover:from-violet-500/40 hover:to-purple-500/40 border border-violet-500/30 hover:border-violet-500/50 rounded-lg text-violet-300 transition-all"
                      title="Download script"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                  </div>
                )}
              </div>

              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 text-sm text-green-400 font-medium flex items-center gap-2"
                >
                  <span>✓</span> Copied to clipboard!
                </motion.div>
              )}

              <div
                ref={scriptRef}
                className="flex-1 overflow-y-auto bg-slate-900/40 rounded-xl p-6 border border-violet-500/10 text-slate-300 font-mono text-sm leading-relaxed whitespace-pre-wrap"
              >
                {script || (
                  <div className="flex items-center justify-center h-full text-slate-500">
                    {loading ? (
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="text-5xl mb-4"
                        >
                          ✨
                        </motion.div>
                        <p className="text-lg font-semibold">Creating your masterpiece...</p>
                        <p className="text-sm mt-2">This usually takes 10-30 seconds</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Film className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                        <p>Enter your video concept and click Generate Script</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16 pt-8 border-t border-slate-800/50"
        >
          <p className="text-slate-400 text-sm">Powered by AI | Create, Download, and Share Your Video Scripts</p>
          <p className="text-slate-500 text-xs mt-3">Transform your ideas into professional video scripts instantly</p>
        </motion.div>
      </div>
    </div>
  );
}
