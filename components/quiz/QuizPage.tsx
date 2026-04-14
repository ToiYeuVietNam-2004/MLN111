'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  Moon,
  RefreshCw,
  Sparkles,
  Sun,
  Trophy,
  XCircle,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useMemo, useRef, useState } from 'react'
import GradientButton from '@/components/quiz/GradientButton'
import ProgressBar from '@/components/quiz/ProgressBar'

const questions = [
  {
    question: 'Cái nào quyết định ý thức theo duy vật?',
    options: ['Ý thức', 'Vật chất', 'Tinh thần', 'Niềm tin'],
    answer: 1,
    explain: 'Duy vật cho rằng vật chất có trước và quyết định ý thức.'
  },
  {
    question: 'Duy tâm cho rằng điều gì có trước?',
    options: ['Vật chất', 'Tự nhiên', 'Ý thức', 'Khoa học'],
    answer: 2,
    explain: 'Duy tâm cho rằng ý thức (tinh thần) có trước và quyết định thế giới.'
  },
  {
    question: 'Biện chứng nghĩa là gì?',
    options: ['Không thay đổi', 'Luôn vận động và phát triển', 'Đứng yên', 'Ngẫu nhiên'],
    answer: 1,
    explain: 'Biện chứng là sự vận động, biến đổi và phát triển không ngừng.'
  },
  {
    question: 'Quy luật mâu thuẫn nói gì?',
    options: ['Không có mâu thuẫn', 'Mâu thuẫn thúc đẩy phát triển', 'Mâu thuẫn phá hủy mọi thứ', 'Mâu thuẫn là sai'],
    answer: 1,
    explain: 'Mâu thuẫn là động lực thúc đẩy sự phát triển.'
  },
  {
    question: 'Ví dụ nào là duy vật?',
    options: [
      'Trời mưa vì thần linh',
      'Con người do tự nhiên tiến hóa',
      'Số phận đã định',
      'Ý nghĩ tạo ra thế giới'
    ],
    answer: 1,
    explain: 'Duy vật giải thích bằng quy luật tự nhiên, không phải thần linh.'
  },
  {
    question: 'Phát triển theo biện chứng là gì?',
    options: [
      'Lặp lại y nguyên',
      'Tăng giảm ngẫu nhiên',
      'Phát triển qua các bước phủ định',
      'Không thay đổi'
    ],
    answer: 2,
    explain: 'Phát triển là quá trình phủ định cái cũ để tạo cái mới.'
  }
]

function getFeedback(score: number) {
  if (score <= 2) return 'Keep learning'
  if (score <= 4) return 'Good job'
  return 'Excellent'
}

export default function QuizPage() {
  const navigate = useNavigate()
  const audioCtxRef = useRef<AudioContext | null>(null)

  const [isDark, setIsDark] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  )
  const [submitted, setSubmitted] = useState(false)

  const currentQuestion = questions[currentIndex]
  const selected = selectedAnswers[currentIndex]

  const score = useMemo(() => {
    return questions.reduce((acc, q, idx) => {
      return selectedAnswers[idx] === q.answer ? acc + 1 : acc
    }, 0)
  }, [selectedAnswers])

  const progressPercent = useMemo(() => {
    return ((currentIndex + 1) / questions.length) * 100
  }, [currentIndex])

  const playClick = () => {
    if (typeof window === 'undefined') return

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext
    if (!AudioContextClass) return

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass()
    }

    const ctx = audioCtxRef.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.value = 420
    gain.gain.value = 0.001

    osc.connect(gain)
    gain.connect(ctx.destination)

    const now = ctx.currentTime
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)

    osc.start(now)
    osc.stop(now + 0.09)
  }

  const selectAnswer = (optionIdx: number) => {
    if (submitted) return

    playClick()
    setSelectedAnswers((prev) => {
      const next = [...prev]
      next[currentIndex] = optionIdx
      return next
    })
  }

  const goNext = () => {
    playClick()
    setDirection(1)
    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1))
  }

  const goPrev = () => {
    playClick()
    setDirection(-1)
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const submitQuiz = () => {
    playClick()
    setSubmitted(true)
  }

  const restartQuiz = () => {
    playClick()
    setSubmitted(false)
    setCurrentIndex(0)
    setDirection(1)
    setSelectedAnswers(Array(questions.length).fill(-1))
  }

  const backHome = () => {
    playClick()
    navigate('/')
    window.location.assign('/')
  }

  const pageBg = isDark
    ? 'from-slate-950 via-slate-900 to-cyan-950 text-slate-100'
    : 'from-cyan-100 via-white to-sky-100 text-slate-900'

  const cardBg = isDark
    ? 'bg-white/10 border-white/20'
    : 'bg-white/55 border-white/60'

  return (
    <div className={`relative min-h-screen overflow-hidden bg-gradient-to-br ${pageBg}`}>
      <div className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-20 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col px-4 pb-8 pt-24 sm:px-8">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 rounded-2xl border p-5 shadow-2xl backdrop-blur-xl ${cardBg}`}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="mb-1 text-xs uppercase tracking-[0.25em] text-cyan-300">
                Challenge Mode
              </p>
              <h1 className="text-2xl font-bold sm:text-3xl">Con đường Biện chứng</h1>
            </div>
            <motion.button
              whileHover={{ rotate: 12, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playClick()
                setIsDark((prev) => !prev)
              }}
              className={`rounded-xl border p-2.5 backdrop-blur-md ${isDark ? 'border-white/25 bg-white/10' : 'border-slate-300/70 bg-white/70'}`}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>
          </div>

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="font-medium">
              Question {currentIndex + 1} / {questions.length}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 font-semibold">
              <Trophy size={14} />
              Score: {submitted ? `${score}/${questions.length}` : '--'}
            </span>
          </div>
          <ProgressBar value={progressPercent} />
        </motion.header>

        <section className={`flex-1 rounded-2xl border p-5 shadow-2xl backdrop-blur-xl sm:p-7 ${cardBg}`}>
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ x: direction > 0 ? 70 : -70, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -70 : 70, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <h2 className="mb-6 text-lg font-semibold sm:text-2xl">{currentQuestion.question}</h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option, optionIdx) => {
                  const isSelected = selected === optionIdx
                  const isCorrect = currentQuestion.answer === optionIdx
                  const isWrongSelected = submitted && isSelected && !isCorrect

                  const optionClass = submitted
                    ? isCorrect
                      ? 'border-emerald-300/80 bg-emerald-400/25 text-emerald-100'
                      : isWrongSelected
                        ? 'border-rose-300/80 bg-rose-500/30 text-rose-100'
                        : 'border-white/25 bg-white/10'
                    : isSelected
                      ? 'border-cyan-300/80 bg-cyan-400/25'
                      : 'border-white/25 bg-white/10 hover:bg-white/20'

                  return (
                    <motion.button
                      key={option}
                      whileHover={submitted ? undefined : { scale: 1.01 }}
                      whileTap={submitted ? undefined : { scale: 0.99 }}
                      onClick={() => selectAnswer(optionIdx)}
                      disabled={submitted}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${optionClass}`}
                    >
                      <span className="pr-4 text-sm sm:text-base">{option}</span>
                      <span>
                        {submitted && isCorrect && <CheckCircle2 size={18} className="text-emerald-200" />}
                        {submitted && isWrongSelected && <XCircle size={18} className="text-rose-200" />}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-2xl border border-sky-300/40 bg-sky-400/15 p-4"
                >
                  <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-sky-200">
                    <Sparkles size={16} />
                    Giải thích
                  </p>
                  <p className="text-sm sm:text-base">{currentQuestion.explain}</p>
                  <p className="mt-2 text-xs text-sky-100/90">
                    Đáp án đúng: {currentQuestion.options[currentQuestion.answer]}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {submitted && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 rounded-2xl border p-5 shadow-2xl backdrop-blur-xl ${cardBg}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Kết quả</p>
                <h3 className="text-xl font-bold">
                  {score}/{questions.length} - {getFeedback(score)}
                </h3>
              </div>
              <GradientButton variant="success" onClick={restartQuiz} className="inline-flex items-center gap-2">
                <RefreshCw size={16} />
                Làm lại
              </GradientButton>
            </div>
          </motion.section>
        )}

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <GradientButton
            variant="ghost"
            onClick={backHome}
            className="inline-flex items-center gap-2"
          >
            <Home size={16} />
            Back Home
          </GradientButton>

          <div className="flex flex-wrap items-center gap-3">
            <GradientButton
              variant="secondary"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Previous
            </GradientButton>

            {currentIndex < questions.length - 1 ? (
              <GradientButton
                onClick={goNext}
                disabled={selected === -1}
                className="inline-flex items-center gap-2"
              >
                Next
                <ArrowRight size={16} />
              </GradientButton>
            ) : (
              <GradientButton
                onClick={submitQuiz}
                disabled={selected === -1 || submitted}
                variant="success"
                className="inline-flex items-center gap-2"
              >
                {submitted ? 'Đã nộp' : 'Submit'}
                <CheckCircle2 size={16} />
              </GradientButton>
            )}
          </div>
        </footer>
      </main>
    </div>
  )
}