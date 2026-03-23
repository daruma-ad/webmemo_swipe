"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { X, Check, RotateCcw, Info, Trophy } from "lucide-react";

// サンプルデータ
const flashcards = [
  {
    id: 1,
    title: "画面の端からスッと横に引き出されるメニュー",
    leftOption: "Modal",
    rightOption: "Drawer",
    correctDirection: "right",
    correctAnswer: "Drawer",
    promptExample: "スマホサイズの時は、左上のアイコンをタップすると左からDrawerメニューが開くようにして"
  },
  {
    id: 2,
    title: "ページの一番上にある、巨大な画像とキャッチコピーのエリア",
    leftOption: "Hero",
    rightOption: "Footer",
    correctDirection: "left",
    correctAnswer: "Hero",
    promptExample: "トップページの一番上に、着物の画像を使った画面幅いっぱいのHeroセクションを作って"
  },
  {
    id: 3,
    title: "ユーザーの入力を促す、最前面に浮かび上がるウィンドウ",
    leftOption: "Popover",
    rightOption: "Modal",
    correctDirection: "right",
    correctAnswer: "Modal",
    promptExample: "「削除しますか？」という確認をModalウィンドウで表示して、誤操作を防ぎたい"
  },
  {
    id: 4,
    title: "ページの下部に固定された、リンクや著作権情報のエリア",
    leftOption: "Footer",
    rightOption: "Header",
    correctDirection: "left",
    correctAnswer: "Footer",
    promptExample: "サイトのFooterにSNSアイコンとプライバシーポリシーへのリンクを追加して"
  }
];

const NINJA_ICON = "/ninja.png";

export default function TinderLearningApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<any>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentCard = flashcards[currentIndex];

  const handleSwipe = (direction: "left" | "right") => {
    if (!currentCard) return;

    const correct = direction === currentCard.correctDirection;
    if (correct) {
      setScore((prev) => prev + 10);
    }
    
    setIsCorrect(correct);
    setLastFeedback(currentCard);
    setShowFeedback(true);
  };

  const nextCard = () => {
    setShowFeedback(false);
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // 全カード終了
      setCurrentIndex(flashcards.length);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setShowFeedback(false);
  };

  return (
    <main className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-center bg-white border-b border-slate-200 shadow-sm z-10">
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            WebMemo Swipe
          </h1>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Frontend Learning</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-bold uppercase leading-none mb-1">Score</p>
            <p className="text-lg font-black text-indigo-600 leading-none">{score}</p>
          </div>
          <div className="h-8 w-px bg-slate-200 mx-1" />
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-bold uppercase leading-none mb-1">Progress</p>
            <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 transition-all duration-300" 
                style={{ width: `${(currentIndex / flashcards.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Area (Card Stack) */}
      <div className="flex-1 relative flex items-center justify-center p-4">
        <AnimatePresence>
          {currentIndex < flashcards.length ? (
            flashcards.slice(currentIndex).reverse().map((card, index, array) => {
              const isTop = index === array.length - 1;
              return (
                <Card 
                  key={card.id}
                  card={card}
                  isTop={isTop}
                  onSwipe={handleSwipe}
                  stackIndex={array.length - 1 - index}
                />
              );
            })
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center p-8 bg-white rounded-3xl shadow-xl border border-slate-100 max-w-sm w-full"
            >
              <div className="mb-6 inline-flex p-4 bg-indigo-50 rounded-full">
                <Trophy className="w-12 h-12 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-black mb-2 text-slate-800">全問終了！</h2>
              <p className="text-slate-500 mb-8">
                お疲れ様でした！<br />
                あなたのスコアは <span className="font-bold text-indigo-600">{score}点</span> です。
              </p>
              <button 
                onClick={restart}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 hover:bg-indigo-700 active:scale-95 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                もう一度挑戦する
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer (Actions) */}
      <footer className="px-8 pb-10 pt-4 flex justify-center items-center gap-8">
        <ActionButton 
          icon={<X className="w-8 h-8" />} 
          color="bg-white text-rose-500 shadow-rose-100" 
          label="Left"
          onClick={() => {
            const topCard = document.getElementById(`card-${flashcards[currentIndex]?.id}`);
            if (topCard) {
                // Manually trigger swipe left would require more complexity, 
                // for simplicity we just call the handler
                handleSwipe("left");
            }
          }}
          disabled={currentIndex >= flashcards.length || showFeedback}
        />
        <ActionButton 
          icon={<Check className="w-8 h-8" />} 
          color="bg-indigo-600 text-white shadow-indigo-200" 
          label="Right"
          onClick={() => handleSwipe("right")}
          disabled={currentIndex >= flashcards.length || showFeedback}
        />
      </footer>

      {/* Feedback Popup (AI Ninja-kun) */}
      <AnimatePresence>
        {showFeedback && (
          <FeedbackModal 
            feedback={lastFeedback} 
            isCorrect={isCorrect} 
            onNext={nextCard} 
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function Card({ card, isTop, onSwipe, stackIndex }: { card: any, isTop: boolean, onSwipe: (dir: "left" | "right") => void, stackIndex: number }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  // Visual Feedback Labels Opacity
  const leftLabelOpacity = useTransform(x, [-100, -50], [1, 0]);
  const rightLabelOpacity = useTransform(x, [50, 100], [0, 1]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) {
      onSwipe("right");
    } else if (info.offset.x < -100) {
      onSwipe("left");
    }
  };

  return (
    <motion.div
      id={`card-${card.id}`}
      style={{ 
        x, 
        rotate, 
        opacity: isTop ? 1 : 1 - stackIndex * 0.1,
        scale: isTop ? 1 : 1 - stackIndex * 0.05,
        y: isTop ? 0 : stackIndex * 15,
        zIndex: 50 - stackIndex,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={isTop ? { x: 0, transition: { type: "spring", stiffness: 300, damping: 20 } } : {}}
      exit={{ x: x.get() > 0 ? 500 : -500, opacity: 0, transition: { duration: 0.3 } }}
      className="absolute w-full max-w-[320px] aspect-[3/4] bg-white rounded-[32px] shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col p-8 cursor-grab active:cursor-grabbing overflow-hidden"
    >
      {/* Success/Fail Overlays */}
      <motion.div 
        style={{ opacity: leftLabelOpacity }}
        className="absolute top-10 left-10 border-4 border-rose-500 rounded-xl px-4 py-2 rotate-[-20deg] z-20 pointer-events-none"
      >
        <span className="text-2xl font-black text-rose-500 uppercase">{card.leftOption}</span>
      </motion.div>
      <motion.div 
        style={{ opacity: rightLabelOpacity }}
        className="absolute top-10 right-10 border-4 border-emerald-500 rounded-xl px-4 py-2 rotate-[20deg] z-20 pointer-events-none"
      >
        <span className="text-2xl font-black text-emerald-500 uppercase">{card.rightOption}</span>
      </motion.div>

      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-2">
            <Info className="w-8 h-8 text-slate-300" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 leading-tight">
          {card.title}
        </h2>
      </div>

      <div className="w-full pt-6 border-t border-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-300 uppercase tracking-widest">
        <span>Web Definition</span>
        <span>Swipe to answer</span>
      </div>
    </motion.div>
  );
}

function ActionButton({ icon, color, label, onClick, disabled }: { icon: any, color: string, label: string, onClick: () => void, disabled?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <button 
        onClick={onClick}
        disabled={disabled}
        className={`${color} w-16 h-16 rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-90 transition-all disabled:opacity-50 disabled:scale-100 disabled:grayscale`}
      >
        {icon}
      </button>
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{label}</span>
    </div>
  );
}

function FeedbackModal({ feedback, isCorrect, onNext }: { feedback: any, isCorrect: boolean, onNext: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-end justify-center p-4"
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-full max-w-lg bg-white rounded-t-[40px] p-8 shadow-2xl relative"
      >
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center overflow-hidden border-2 border-indigo-100">
              <img src={NINJA_ICON} alt="AI Ninja-kun" className="w-16 h-16" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center border-4 border-white ${isCorrect ? "bg-emerald-500" : "bg-rose-500"}`}>
               {isCorrect ? <Check className="w-4 h-4 text-white" /> : <X className="w-4 h-4 text-white" />}
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-black text-slate-800 mb-1">
              {isCorrect ? "正解でござる！" : "残念、次こそは！"}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              答えは「<span className="font-bold text-slate-800">{feedback.correctAnswer}</span>」でござる。AIへのプロンプト例を教えるでござるよ！
            </p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            AI Prompt Example
          </p>
          <div className="bg-white p-4 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium italic relative">
             "{feedback.promptExample}"
             <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-full" />
          </div>
        </div>

        <button 
          onClick={onNext}
          className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 active:scale-[0.98] transition-all"
        >
          次のカードへ
          <Check className="w-5 h-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}
