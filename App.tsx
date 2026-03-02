/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift, Car, Bike, Sparkles, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Components ---

const FloatingHearts = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '110vh', x: `${Math.random() * 100}vw`, opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 1, 1, 0],
            rotate: 360,
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
          className="absolute text-pink-300/30"
        >
          <Heart size={20 + Math.random() * 30} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

const CuteDolls = () => {
  const [isKissing, setIsKissing] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-8">
      <div className="relative flex items-center justify-center gap-8 md:gap-16">
        {/* Boy Doll (Chello) */}
        <motion.div
          animate={{ x: isKissing ? 20 : 0, rotate: isKissing ? 5 : 0 }}
          className="relative cursor-pointer group"
          onClick={() => setIsKissing(!isKissing)}
        >
          <div className="w-24 h-32 bg-blue-100 rounded-t-full relative border-4 border-blue-200 shadow-lg">
             <div className="absolute top-4 left-4 w-3 h-3 bg-black rounded-full" />
             <div className="absolute top-4 right-4 w-3 h-3 bg-black rounded-full" />
             <div className="absolute top-8 left-1/2 -translate-x-1/2 w-4 h-2 bg-pink-300 rounded-full opacity-50" />
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-black rounded-full" />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-blue-600 bg-white px-2 py-0.5 rounded-full shadow-sm">Chello</div>
        </motion.div>

        {/* Heart in middle */}
        <motion.div
          animate={{ scale: isKissing ? [1, 1.5, 1] : 1, opacity: isKissing ? 1 : 0.3 }}
          className="text-red-500"
        >
          <Heart fill="currentColor" size={40} />
        </motion.div>

        {/* Girl Doll (Boo) */}
        <motion.div
          animate={{ x: isKissing ? -20 : 0, rotate: isKissing ? -5 : 0 }}
          className="relative cursor-pointer group"
          onClick={() => setIsKissing(!isKissing)}
        >
          <div className="w-24 h-32 bg-pink-100 rounded-t-full relative border-4 border-pink-200 shadow-lg">
             <div className="absolute top-4 left-4 w-3 h-3 bg-black rounded-full" />
             <div className="absolute top-4 right-4 w-3 h-3 bg-black rounded-full" />
             <div className="absolute top-8 left-1/2 -translate-x-1/2 w-4 h-2 bg-pink-300 rounded-full opacity-50" />
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-12 bg-stone-800 rounded-b-xl" />
             <div className="absolute top-0 -right-2 w-6 h-6 bg-pink-400 rounded-full border-2 border-white" />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-pink-600 bg-white px-2 py-0.5 rounded-full shadow-sm">Boo</div>
        </motion.div>
      </div>
      <p className="text-sm font-medium text-pink-500 italic">Tap them to share a little love!</p>
    </div>
  );
};

const GiftBox = ({ title, icon: Icon, content, color, image }: { title: string, icon: any, content: string, color: string, image?: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative flex flex-col items-center"
    >
      <motion.div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-32 h-32 md:w-48 md:h-48 ${color} rounded-2xl cursor-pointer flex items-center justify-center shadow-xl border-4 border-white/20 relative overflow-hidden group`}
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center"
            >
              <Gift size={48} className="text-white mb-2" />
              <span className="text-white font-bold text-sm uppercase tracking-widest">Open Me</span>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center w-full h-full relative"
            >
              {image ? (
                <div className="w-full h-full p-2">
                  <img 
                    src={image} 
                    alt={content} 
                    className="w-full h-full object-cover rounded-xl shadow-inner"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-0 right-0 bg-black/50 backdrop-blur-sm py-1">
                    <span className="text-white font-bold text-sm">{content}</span>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <Icon size={48} className="text-white mb-2" />
                  <span className="text-white font-bold text-lg">{content}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        
        {/* Ribbon */}
        {!isOpen && (
          <>
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-white/30" />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-white/30" />
          </>
        )}
      </motion.div>
      <span className="mt-4 text-stone-600 font-serif italic">{title}</span>
    </motion.div>
  );
};

export default function App() {
  const [step, setStep] = useState<'intro' | 'letter' | 'proposal' | 'success'>('intro');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noMessage, setNoMessage] = useState('');
  const [isMuted, setIsMuted] = useState(true);
  
  const handleSwipe = (event: any, info: any) => {
    if (info.offset.x > 100) {
      setStep('letter');
    }
  };

  const handleNoHover = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoButtonPos({ x, y });
    setNoMessage('chello think panni sollu da..i am ur precious ponnu');
  };

  const handleYes = () => {
    setStep('success');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff']
    });
  };

  return (
    <div className="min-h-screen bg-[#fdf8f5] text-stone-800 font-sans selection:bg-pink-200 overflow-x-hidden">
      <FloatingHearts />

      {/* Audio Toggle (Visual only for demo) */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 right-6 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-pink-100 text-pink-500 hover:scale-110 transition-transform"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            className="h-screen flex flex-col items-center justify-center p-6 text-center relative z-10"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h1 className="text-6xl md:text-8xl font-serif italic text-stone-900 mb-4">Chello & Boo</h1>
              <p className="text-stone-500 tracking-[0.2em] uppercase text-sm">A Journey of Six Months</p>
            </motion.div>

            <div className="relative w-full max-w-xs">
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 200 }}
                onDragEnd={handleSwipe}
                className="bg-white p-4 rounded-full shadow-2xl border border-pink-100 flex items-center justify-between cursor-grab active:cursor-grabbing relative z-20"
              >
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white shadow-lg">
                  <ChevronRight />
                </div>
                <span className="flex-1 text-stone-400 font-medium text-sm tracking-widest uppercase">Swipe Right to Start</span>
              </motion.div>
              <div className="absolute inset-0 bg-pink-100 rounded-full blur-xl opacity-30 -z-10" />
            </div>
          </motion.div>
        )}

        {step === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl mx-auto px-6 py-24 relative z-10"
          >
            <div className="bg-white/40 backdrop-blur-md p-8 md:p-16 rounded-[3rem] border border-white/60 shadow-2xl">
              <header className="mb-12 text-center">
                <span className="text-pink-500 font-serif italic text-xl">My dearest Chello,</span>
              </header>

              <div className="space-y-8 font-serif text-lg md:text-xl leading-relaxed text-stone-700">
                <p>
                  Do you remember the first time we spoke? That random message on Instagram, a digital "heyy" that sparked something so unexpectedly vibrant. I was just scrolling through, and then there you were, captivating me with your words. It's funny how a few lines of text could lead to so much, isn't it? We'd share our days, every detail, every little thing, and suddenly hours would melt away like the sun setting over the horizon.
                </p>
                
                <div className="flex justify-center py-4">
                   <div className="h-px w-24 bg-stone-200" />
                </div>

                <p>
                  Then there was the fun of our cultural exchange. You, my Tamilian boy diligently trying to conquer Kannada, stumbling over the words just for me. And me? Well, I admit, I might have picked up a few colorful Tamil phrases, just for you, of course. It always made me laugh to hear you chuckle when I used them.
                </p>

                <p>
                  Our first outing… oh Chello, that was quite something, wasn't it? The hiccup we faced that day, it could have easily been the end for many. I remember thinking, "He's going to walk away after this." But you didn't. We faced it together, hand-in-hand, shoulder-to-shoulder. That's when I realised it wasn't just going to be dating anymore. It was the day my heart truly began to fall for you, layer by layer, like the petals of a blooming flower.
                </p>

                <CuteDolls />

                <p>
                  I love waking you up, just to hear that sleepy, gruff voice of yours. It's like a warm blanket on a cool morning. And then there are the little hints you drop, those not-so subtle suggestions of a future with you, forever. I play it cool, pretending we're just friends, teasing you a little bit because it's the most fun thing to do. But inside, my heart is doing little somersaults.
                </p>

                <p>
                  You know, taking care of you in the smallest of ways brings me so much joy. I notice every little detail, and it's my way of showing you how much you mean to me. And you, my patient, wonderful boy, you pamper me in return. You handle my mood swings with such grace, never faltering, always understanding.
                </p>

                <p>
                  It's been six months, six months of laughter, shared stories, and growing feelings. Six months of this incredible journey. And as I look ahead, all I see is more of this, but amplified – more love, more adventure, and an infinity of unforgettable memories. I hope with all my heart that this journey continues with you by my side.
                </p>

                <p>
                  I know this isn't the grand official declaration I might write next year, but for now, this holds all my emotions, all my hope. So, please don't break this little heart of mine, the one that's holding such a very big, beautiful hope for us.
                </p>
              </div>

              <footer className="mt-16 text-center space-y-2">
                <p className="text-stone-400 uppercase tracking-widest text-xs">With all my love,</p>
                <p className="text-pink-600 font-serif italic text-2xl">Your chubby face!</p>
              </footer>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep('proposal')}
                className="mt-16 w-full py-6 bg-stone-900 text-white rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-stone-800 transition-colors"
              >
                Continue Our Story <ChevronRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 'proposal' && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10"
          >
            <div className="bg-white/80 backdrop-blur-xl p-12 md:p-20 rounded-[4rem] border border-pink-100 shadow-2xl text-center max-w-2xl w-full">
              <Heart className="mx-auto text-red-500 mb-8 animate-pulse" size={64} fill="currentColor" />
              <h3 className="text-3xl md:text-5xl font-serif italic text-stone-900 mb-12">
                Chello, will you be with me forever?
              </h3>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleYes}
                  className="px-12 py-4 bg-pink-500 text-white rounded-full font-bold text-xl shadow-lg shadow-pink-200 hover:bg-pink-600 transition-colors w-full md:w-auto"
                >
                  YES, FOREVER!
                </motion.button>

                <motion.button
                  animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                  onMouseEnter={handleNoHover}
                  onClick={handleNoHover}
                  className="px-12 py-4 bg-stone-100 text-stone-400 rounded-full font-bold text-xl border border-stone-200 w-full md:w-auto cursor-default"
                >
                  No
                </motion.button>
              </div>

              <AnimatePresence>
                {noMessage && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 text-pink-500 font-medium italic"
                  >
                    {noMessage}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex flex-col items-center justify-center py-24 px-6 text-center relative z-10"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10 }}
              className="mb-8"
            >
              <div className="relative">
                <Heart size={120} className="text-red-500" fill="currentColor" />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 flex items-center justify-center text-white font-bold text-4xl"
                >
                  ❤️
                </motion.div>
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-serif italic text-stone-900 mb-6">I Knew It!</h1>
            <p className="text-xl text-stone-600 max-w-md mx-auto leading-relaxed mb-12">
              You're stuck with me now, Chello. To infinity and beyond, with our BMW, GT 650, and Porsche (in our dreams for now, but soon in reality!).
            </p>

            <div className="text-center mb-12 space-y-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block text-pink-500 mb-2"
              >
                <Sparkles size={32} />
              </motion.div>
              <h2 className="text-2xl md:text-4xl font-serif italic text-stone-900">Surprise! Here are your gifts...</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <GiftBox 
                title="For our long drives" 
                icon={Car} 
                content="BMW" 
                color="bg-blue-500" 
                image="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600"
              />
              <GiftBox 
                title="For your adventures" 
                icon={Bike} 
                content="GT 650" 
                color="bg-orange-500" 
                image="https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=600"
              />
              <GiftBox 
                title="For our dreams" 
                icon={Car} 
                content="Porsche 911" 
                color="bg-red-500" 
                image="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600"
              />
            </div>
            
            <div className="mt-12 flex items-center gap-4 text-pink-500 font-serif italic text-2xl">
              <span>Chello</span>
              <Heart fill="currentColor" size={24} />
              <span>Boo</span>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-16 text-stone-400 text-sm tracking-widest uppercase"
            >
              Our journey continues...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-200 via-red-200 to-pink-200 opacity-50" />
    </div>
  );
}

