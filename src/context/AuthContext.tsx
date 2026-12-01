import { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react'
import type { ReactNode } from 'react'
import { demoAdminLogin, demoStudentLogin } from '../data/mockData'
import type { AuthUser, LoginFormData, SignupFormData, UserRole } from '../types'
import { validateAbuEmail, validateMatricNumber, validatePassword } from '../utils/validation'

export type AuthContextValue = {
  isAuthenticated: boolean
  user: AuthUser | null
  registeredStudents: AuthUser[]
  login: (data: LoginFormData) => { success: boolean; message: string }
  signup: (data: SignupFormData) => { success: boolean; message: string }
  logout: () => void
  canAccess: (role: UserRole) => boolean
  verifyStudent: (matricNumber: string) => void
  registerAdmin: (data: SignupFormData) => { success: boolean; message: string }
}

type RegisteredUser = AuthUser & { password?: string }

const STORAGE_KEY = 'abu-voting-auth-user'
const STUDENTS_STORAGE_KEY = 'abu-voting-registered-students'

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const normalizeMatric = (matric: string) => matric.trim().toUpperCase().replace(/\//g, '')

const stripPassword = ({ password: _password, ...user }: RegisteredUser): AuthUser => {
  void _password
  return user
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        return JSON.parse(stored) as AuthUser
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    return null
  })

  const [registeredStudents, setRegisteredStudents] = useState<RegisteredUser[]>(() => {
    const stored = localStorage.getItem(STUDENTS_STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as unknown
        return Array.isArray(parsed) ? (parsed as RegisteredUser[]) : []
      } catch {
        localStorage.removeItem(STUDENTS_STORAGE_KEY)
      }
    }
    return []
  })

  // Sync with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(registeredStudents))
  }, [registeredStudents])

  const login = useCallback(
    (data: LoginFormData) => {
      const matric = normalizeMatric(data.matricNumber)
      const email = data.schoolEmail.trim().toLowerCase()
      const role = data.role

      if (!matric || !email || !data.password.trim()) {
        return { success: false, message: 'Missing credentials' }
      }

      if (!validateAbuEmail(email)) {
        return { success: false, message: 'Invalid ABU email' }
      }

      // Check registered users (students or admins)
      const existing = registeredStudents.find(
        (s) => normalizeMatric(s.matricNumber) === matric && s.schoolEmail === email && s.role === role
      )

      if (existing) {
        if (existing.password === data.password) {
          setUser(stripPassword(existing))
          return { success: true, message: 'Login successful' }
        }
        return { success: false, message: 'Invalid password' }
      }

      // Check demo student
      if (
        role === 'student' &&
        matric === normalizeMatric(demoStudentLogin.matricNumber) &&
        email === demoStudentLogin.schoolEmail &&
        data.password === demoStudentLogin.password
      ) {
        const demoUser: AuthUser = {
          fullName: 'Amina Yusuf',
          matricNumber: matric,
          schoolEmail: email,
          role: 'student',
          isVerified: true,
          faculty: 'Faculty of Physical Sciences',
          department: 'Computer Science',
          level: '400 Level',
        }
        setUser(demoUser)
        return { success: true, message: 'Login successful' }
      }

      // Check demo admin
      if (
        role === 'admin' &&
        matric === normalizeMatric(demoAdminLogin.matricNumber) &&
        email === demoAdminLogin.schoolEmail &&
        data.password === demoAdminLogin.password
      ) {
        const adminUser: AuthUser = {
          fullName: 'Election Admin',
          matricNumber: matric,
          schoolEmail: email,
          role: 'admin',
          isVerified: true,
        }
        setUser(adminUser)
        return { success: true, message: 'Login successful' }
      }

      return { success: false, message: 'Invalid credentials or role' }
    },
    [registeredStudents]
  )

  const signup = useCallback(
    (data: SignupFormData) => {
      if (data.password !== data.confirmPassword) {
        return { success: false, message: 'Passwords mismatch' }
      }
      if (!validateAbuEmail(data.schoolEmail)) {
        return { success: false, message: 'Invalid email' }
      }
      if (!validateMatricNumber(data.matricNumber)) {
        return { success: false, message: 'Invalid matric' }
      }
      if (!validatePassword(data.password)) {
        return { success: false, message: 'Weak password' }
      }
      if (!data.studentIdImage) {
        return { success: false, message: 'ID image required' }
      }

      const matric = normalizeMatric(data.matricNumber)
      const email = data.schoolEmail.trim().toLowerCase()

      // Check for existing
      const exists = registeredStudents.some(
        (s) => normalizeMatric(s.matricNumber) === matric || s.schoolEmail === email
      )
      if (exists) {
        return { success: false, message: 'Student already registered' }
      }

      const newUser: RegisteredUser = {
        fullName: data.fullName,
        matricNumber: matric,
        schoolEmail: email,
        role: data.role || 'student',
        isVerified: data.role === 'admin',
        studentIdImage: data.studentIdImage,
        faculty: data.faculty,
        department: data.department,
        level: data.level,
        password: data.password,
      }

      setRegisteredStudents((prev) => [...prev, newUser])
      setUser(stripPassword(newUser))

      return { success: true, message: 'Registration successful — pending verification' }
    },
    [registeredStudents]
  )

  const logout = useCallback(() => setUser(null), [])

  const canAccess = useCallback((role: UserRole) => user?.role === role, [user])

  const verifyStudent = useCallback(
    (matricNumber: string) => {
      const targetMatric = normalizeMatric(matricNumber)
      setRegisteredStudents((prev) =>
        prev.map((s) => (normalizeMatric(s.matricNumber) === targetMatric ? { ...s, isVerified: true } : s))
      )
      if (user && normalizeMatric(user.matricNumber) === targetMatric) {
        setUser((prev) => (prev ? { ...prev, isVerified: true } : null))
      }
    },
    [user]
  )

  const registerAdmin = useCallback(
    (data: SignupFormData) => {
      if (user?.role !== 'admin') {
        return { success: false, message: 'Only an admin can register another admin' }
      }

      if (data.password !== data.confirmPassword) {
        return { success: false, message: 'Passwords mismatch' }
      }

      if (!validatePassword(data.password)) {
        return { success: false, message: 'Weak password' }
      }

      const adminId = normalizeMatric(data.matricNumber)
      const email = data.schoolEmail.trim().toLowerCase()

      // Check for existing
      const exists = registeredStudents.some(
        (s) => normalizeMatric(s.matricNumber) === adminId || s.schoolEmail === email
      )
      if (exists) {
        return { success: false, message: 'Administrator already registered' }
      }

      const newAdmin: RegisteredUser = {
        fullName: data.fullName,
        matricNumber: adminId,
        schoolEmail: email,
        role: 'admin',
        isVerified: true,
        password: data.password,
      }

      setRegisteredStudents((prev) => [...prev, newAdmin])
      return { success: true, message: 'Administrator successfully registered' }
    },
    [user, registeredStudents]
  )

  const value = useMemo(
    () => ({
      isAuthenticated: !!user,
      user,
      registeredStudents: registeredStudents.map(stripPassword),
      login,
      signup,
      logout,
      canAccess,
      verifyStudent,
      registerAdmin,
    }),
    [user, registeredStudents, login, signup, logout, canAccess, verifyStudent, registerAdmin]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Hook is intentionally co-located with the provider for this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
