import { useState, type FormEvent } from 'react'
import { metrics, faculties, departments, levels } from '../data/mockData'
import type { Candidate, SignupFormData } from '../types'
import { useAuth } from '../context/AuthContext'

type AdminDashboardPageProps = {
  candidateForm: Omit<Candidate, 'id'>
  candidates: Candidate[]
  onChangeField: (field: keyof Omit<Candidate, 'id'>, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function AdminDashboardPage({
  candidateForm,
  candidates,
  onChangeField,
  onSubmit,
}: AdminDashboardPageProps) {
  const { registeredStudents, verifyStudent, registerAdmin } = useAuth()
  const [adminForm, setAdminForm] = useState<SignupFormData>({
    fullName: '',
    matricNumber: '',
    schoolEmail: '',
    password: '',
    confirmPassword: '',
    faculty: '',
    department: '',
    level: '',
  })
  const [adminFeedback, setAdminFeedback] = useState('')

  const handleAdminSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (adminForm.password !== adminForm.confirmPassword) {
      setAdminFeedback('Passwords do not match')
      return
    }
    const result = registerAdmin(adminForm)
    setAdminFeedback(result.message)
    if (result.success) {
      setAdminForm({
        fullName: '',
        matricNumber: '',
        schoolEmail: '',
        password: '',
        confirmPassword: '',
        faculty: '',
        department: '',
        level: '',
      })
    }
  }

  const pendingStudents = (registeredStudents || []).filter((s) => !s.isVerified && s.role === 'student')

  return (
    <main className="page">
      <section className="section-grid">
        {metrics.slice(0, 3).map((metric) => (
          <article className="stat-card" key={metric.label}>
            <p className="stat-label">{metric.label}</p>
            <h3>{metric.value}</h3>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <article className="card">
          <div className="section-heading">
            <p className="eyebrow">Election Management</p>
            <h2>Candidate Administration</h2>
            <p>Add new candidates to the official election ballot.</p>
          </div>
          <form className="candidate-form" onSubmit={onSubmit}>
            <input
              onChange={(event) => onChangeField('name', event.target.value)}
              placeholder="Full Name"
              required
              value={candidateForm.name}
            />
            <select
              onChange={(event) => onChangeField('faculty', event.target.value)}
              required
              value={candidateForm.faculty}
            >
              <option value="">Select Faculty</option>
              {faculties.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
            <select
              onChange={(event) => onChangeField('department', event.target.value)}
              required
              value={candidateForm.department}
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <div className="auth-form-grid">
              <select
                onChange={(event) => onChangeField('level', event.target.value)}
                required
                value={candidateForm.level}
              >
                <option value="">Select Level</option>
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <input
                onChange={(event) => onChangeField('position', event.target.value)}
                placeholder="Election Position"
                required
                value={candidateForm.position}
              />
            </div>
            <input
              onChange={(event) => onChangeField('slogan', event.target.value)}
              placeholder="Campaign Slogan"
              required
              value={candidateForm.slogan}
            />
            <textarea
              onChange={(event) => onChangeField('manifesto', event.target.value)}
              placeholder="Candidate Manifesto"
              required
              rows={4}
              value={candidateForm.manifesto}
            />
            <button className="button button-primary" type="submit">
              Register Candidate
            </button>
          </form>
        </article>

        <article className="card">
          <div className="section-heading">
            <p className="eyebrow">Pending Verifications</p>
            <h2>Student Identity Review</h2>
            <p>Verify student ID uploads against institutional records.</p>
          </div>
          <div className="pending-list">
            {pendingStudents.length === 0 ? (
              <p className="helper-text">No pending verifications at this time.</p>
            ) : (
              pendingStudents.map((student) => (
                <div className="pending-item card" key={student.matricNumber} style={{ marginBottom: '1rem', padding: '1rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                    {student.studentIdImage && (
                      <img 
                        src={student.studentIdImage} 
                        alt="Student ID" 
                        style={{ width: '100px', height: 'auto', borderRadius: '4px', border: '1px solid #ddd' }} 
                      />
                    )}
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: 0 }}>{student.fullName}</h4>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.875rem', color: '#666' }}>
                        {student.matricNumber} | {student.faculty}
                      </p>
                      <button 
                        className="button button-primary" 
                        style={{ marginTop: '0.5rem', padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}
                        onClick={() => verifyStudent(student.matricNumber)}
                      >
                        Approve & Verify
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </article>
      </section>

      <section className="content-grid">
        <article className="card">
          <div className="section-heading">
            <p className="eyebrow">Committee Management</p>
            <h2>Register New Administrator</h2>
            <p>Grant election committee privileges to official staff members.</p>
          </div>
          <form className="candidate-form" onSubmit={handleAdminSubmit}>
            <input
              onChange={(e) => setAdminForm({ ...adminForm, fullName: e.target.value })}
              placeholder="Full Name"
              required
              value={adminForm.fullName}
            />
            <div className="auth-form-grid">
              <input
                onChange={(e) => setAdminForm({ ...adminForm, matricNumber: e.target.value })}
                placeholder="Administrator ID"
                required
                value={adminForm.matricNumber}
              />
              <input
                onChange={(e) => setAdminForm({ ...adminForm, schoolEmail: e.target.value })}
                placeholder="Institutional Email"
                required
                type="email"
                value={adminForm.schoolEmail}
              />
            </div>
            <div className="auth-form-grid">
              <input
                onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                placeholder="Create Password"
                required
                type="password"
                value={adminForm.password}
              />
              <input
                onChange={(e) => setAdminForm({ ...adminForm, confirmPassword: e.target.value })}
                placeholder="Confirm Password"
                required
                type="password"
                value={adminForm.confirmPassword}
              />
            </div>
            {adminFeedback && (
              <div className={`feedback ${adminFeedback.includes('successfully') ? 'success' : ''}`}>
                {adminFeedback}
              </div>
            )}
            <button className="button button-primary" type="submit">
              Register Administrator
            </button>
          </form>
        </article>

        <article className="card">
          <div className="section-heading">
            <p className="eyebrow">Active Committee</p>
            <h2>Election Staff List</h2>
            <p>Currently authorized election committee members.</p>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>ID</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {registeredStudents
                  .filter((u) => u.role === 'admin')
                  .map((admin) => (
                    <tr key={admin.matricNumber}>
                      <td>{admin.fullName}</td>
                      <td>{admin.matricNumber}</td>
                      <td>{admin.schoolEmail}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <section className="card">
        <div className="section-heading">
          <p className="eyebrow">Candidate Register</p>
          <h2>Current Election Candidates</h2>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Faculty</th>
                <th>Department</th>
                <th>Level</th>
                <th>Position</th>
                <th>Total Votes</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate) => (
                <tr key={candidate.id}>
                  <td>{candidate.name}</td>
                  <td>{candidate.faculty}</td>
                  <td>{candidate.department}</td>
                  <td>{candidate.level}</td>
                  <td>{candidate.position}</td>
                  <td>
                    <span className="status-badge status-success" style={{ fontSize: '1rem' }}>
                      {candidate.votes.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
