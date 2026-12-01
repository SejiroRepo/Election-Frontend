import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { AppShell } from './components/layout/AppShell'
import { AuthProvider, useAuth } from './context/AuthContext'
import { candidates as initialCandidates } from './data/mockData'
import type { Candidate } from './types'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { StudentDashboardPage } from './pages/StudentDashboardPage'

const VOTES_STORAGE_KEY = 'abu-voting-cast-votes'

type CastVotes = Record<string, number>

function VotingApp() {
  const { user } = useAuth()
  const [draftCandidateId, setDraftCandidateId] = useState<number>(initialCandidates[0]?.id ?? 0)
  const [castVotes, setCastVotes] = useState<CastVotes>(() => {
    const stored = localStorage.getItem(VOTES_STORAGE_KEY)
    if (!stored) {
      return {}
    }

    try {
      const parsed = JSON.parse(stored) as unknown
      return parsed && typeof parsed === 'object' ? (parsed as CastVotes) : {}
    } catch {
      localStorage.removeItem(VOTES_STORAGE_KEY)
      return {}
    }
  })
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates)
  const [candidateForm, setCandidateForm] = useState({
    name: '',
    faculty: '',
    department: '',
    level: '',
    position: 'SUG President',
    manifesto: '',
    slogan: '',
    votes: 0,
  })

  useEffect(() => {
    localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(castVotes))
  }, [castVotes])

  const voterKey = user?.role === 'student' ? user.matricNumber.trim().toUpperCase().replace(/\//g, '') : null
  const votedCandidateId = voterKey !== null ? castVotes[voterKey] : undefined
  const hasVoted = votedCandidateId !== undefined

  const selectedCandidateId = useMemo(() => {
    if (hasVoted && votedCandidateId !== undefined) {
      return votedCandidateId
    }

    return candidates.some((candidate) => candidate.id === draftCandidateId)
      ? draftCandidateId
      : (candidates[0]?.id ?? 0)
  }, [candidates, draftCandidateId, hasVoted, votedCandidateId])

  const selectedCandidate = useMemo(
    () => candidates.find((candidate) => candidate.id === selectedCandidateId),
    [candidates, selectedCandidateId],
  )

  const receiptId = useMemo(() => {
    if (!hasVoted || !selectedCandidate || !voterKey) {
      return 'Pending'
    }

    return `ABU-SUG-2026-${String(selectedCandidate.id).padStart(3, '0')}-8F2A`
  }, [hasVoted, selectedCandidate, voterKey])

  const handleVoteSubmit = () => {
    if (!selectedCandidate || !voterKey || !user?.isVerified || hasVoted) {
      return
    }

    setCastVotes((current) => ({
      ...current,
      [voterKey]: selectedCandidate.id,
    }))
  }

  const handleCandidateSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextId = candidates.reduce((maxId, candidate) => Math.max(maxId, candidate.id), 0) + 1
    const nextCandidate: Candidate = {
      id: nextId,
      ...candidateForm,
    }

    setCandidates((current) => [...current, nextCandidate])
    setCandidateForm({
      name: '',
      faculty: '',
      department: '',
      level: '',
      position: 'SUG President',
      manifesto: '',
      slogan: '',
      votes: 0,
    })
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />} path="/">
          <Route
            element={<HomePage candidateCount={candidates.length} />}
            index
          />
          <Route element={<LoginPage />} path="login" />
          <Route element={<SignupPage />} path="signup" />

          <Route
            element={
              <ProtectedRoute role="student">
                <StudentDashboardPage
                  candidates={candidates}
                  hasVoted={hasVoted}
                  receiptId={receiptId}
                  selectedCandidate={selectedCandidate}
                  selectedCandidateId={selectedCandidateId}
                  onSelectCandidate={setDraftCandidateId}
                  onVote={handleVoteSubmit}
                />
              </ProtectedRoute>
            }
            path="vote"
          />

          <Route
            element={
              <ProtectedRoute role="admin">
                <AdminDashboardPage
                  candidateForm={candidateForm}
                  candidates={candidates}
                  onChangeField={(field, value) =>
                    setCandidateForm((current) => ({ ...current, [field]: value }))
                  }
                  onSubmit={handleCandidateSubmit}
                />
              </ProtectedRoute>
            }
            path="admin"
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <VotingApp />
    </AuthProvider>
  )
}

export default App
