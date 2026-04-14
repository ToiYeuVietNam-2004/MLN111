'use client'

import QuizPage from '@/components/quiz/QuizPage'
import { MemoryRouter } from 'react-router-dom'

export default function QuizRoutePage() {
  return (
    <MemoryRouter initialEntries={['/quiz']}>
      <QuizPage />
    </MemoryRouter>
  )
}