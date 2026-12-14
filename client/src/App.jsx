
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const emptyForm = {
  session_id: '',
  student_id: '',
  attendance_status: 'Present',
  remarks: '',
}

function App() {
  const [records, setRecords] = useState([])
  const [sessions, setSessions] = useState([])
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function loadRecords() {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_URL}/api/attendance`)
      if (!response.ok) throw new Error('Unable to load attendance records.')
      const data = await response.json()
      setRecords(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function loadOptions() {
    try {
      const response = await fetch(`${API_URL}/api/attendance/options`)
      if (!response.ok) throw new Error('Unable to load form options.')
      const data = await response.json()
      setSessions(data.sessions || [])
      setStudents(data.students || [])
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadRecords()
    loadOptions()
  }, [])

  function openAddForm() {
    setEditingId(null)
    setForm(emptyForm)
    setShowForm(true)
    setMessage('')
  }

  function openEditForm(record) {
    setEditingId(record.attendance_id)
    setForm({
      session_id: record.session_id,
      student_id: record.student_id,
      attendance_status: record.attendance_status,
      remarks: record.remarks || '',
    })
    setShowForm(true)
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const url = editingId
        ? `${API_URL}/api/attendance/${editingId}`
        : `${API_URL}/api/attendance`

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: Number(form.session_id),
          student_id: Number(form.student_id),
          attendance_status: form.attendance_status,
          remarks: form.remarks.trim() || null,
        }),
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || 'Unable to save attendance record.')
      }

      setShowForm(false)
      setMessage(editingId ? 'Attendance record updated.' : 'Attendance record added.')
      await loadRecords()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function deleteRecord(id) {
    const confirmed = window.confirm('Are you sure you want to delete this attendance record?')
    if (!confirmed) return

    try {
      setError('')
      setMessage('')
      const response = await fetch(`${API_URL}/api/attendance/${id}`, {
        method: 'DELETE',
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'Unable to delete record.')

      setMessage('Attendance record deleted.')
      await loadRecords()
    } catch (err) {
      setError(err.message)
    }
  }

  const filteredRecords = records.filter((record) => {
    const fullName = `${record.first_name} ${record.last_name}`.toLowerCase()
    const searchMatch =
      fullName.includes(search.toLowerCase()) ||
      String(record.student_number).toLowerCase().includes(search.toLowerCase()) ||
      String(record.section_code).toLowerCase().includes(search.toLowerCase())

    const statusMatch =
      statusFilter === 'All' || record.attendance_status === statusFilter

    return searchMatch && statusMatch
  })

  const counts = {
    total: records.length,
    present: records.filter((r) => r.attendance_status === 'Present').length,
    late: records.filter((r) => r.attendance_status === 'Late').length,
    absent: records.filter((r) => r.attendance_status === 'Absent').length,
    excused: records.filter((r) => r.attendance_status === 'Excused').length,
  }

  return (
    <main className="app">
      <header className="topbar">
        <div>
          <p className="eyebrow">STUDENT MANAGEMENT</p>
          <h1>Online Student Attendance System</h1>
          <p className="subtitle">Manage and monitor student attendance records.</p>
        </div>
        <button className="primary-button" onClick={openAddForm}>
          + Add Attendance
        </button>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <span>Total Records</span>
          <strong>{counts.total}</strong>
        </div>
        <div className="summary-card">
          <span>Present</span>
          <strong>{counts.present}</strong>
        </div>
        <div className="summary-card">
          <span>Late</span>
          <strong>{counts.late}</strong>
        </div>
        <div className="summary-card">
          <span>Absent</span>
          <strong>{counts.absent}</strong>
        </div>
        <div className="summary-card">
          <span>Excused</span>
          <strong>{counts.excused}</strong>
        </div>
      </section>

      <section className="records-panel">
        <div className="panel-heading">
          <div>
            <h2>Attendance Records</h2>
            <p>View, search, and manage recorded attendance.</p>
          </div>
          <button className="secondary-button" onClick={loadRecords}>
            Refresh
          </button>
        </div>

        <div className="filters">
          <input
            type="search"
            placeholder="Search student, number, or section..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="Absent">Absent</option>
            <option value="Excused">Excused</option>
          </select>
        </div>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="empty-message">Loading attendance records...</p>
        ) : filteredRecords.length === 0 ? (
          <p className="empty-message">No attendance records found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student Number</th>
                  <th>Student Name</th>
                  <th>Section</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Remarks</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.attendance_id}>
                    <td>{record.attendance_id}</td>
                    <td>{record.student_number}</td>
                    <td>{record.first_name} {record.last_name}</td>
                    <td>{record.section_code}</td>
                    <td>{new Date(record.attendance_date).toLocaleDateString()}</td>
                    <td>
                      <span className={`status ${record.attendance_status.toLowerCase()}`}>
                        {record.attendance_status}
                      </span>
                    </td>
                    <td>{record.remarks || '—'}</td>
                    <td className="actions">
                      <button className="edit-button" onClick={() => openEditForm(record)}>
                        Edit
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => deleteRecord(record.attendance_id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="record-count">Showing {filteredRecords.length} record(s)</p>
      </section>

      {showForm && (
        <div className="modal-backdrop">
          <section className="form-modal">
            <div className="panel-heading">
              <div>
                <h2>{editingId ? 'Edit Attendance' : 'Add Attendance'}</h2>
                <p>Enter the attendance information below.</p>
              </div>
              <button className="close-button" onClick={() => setShowForm(false)}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Class session
                <select
                  required
                  value={form.session_id}
                  onChange={(e) => setForm({ ...form, session_id: e.target.value })}
                >
                  <option value="">Select a session</option>
                  {sessions.map((session) => (
                    <option key={session.session_id} value={session.session_id}>
                      Session {session.session_id} — {session.section_code || `Section ${session.section_id}`} — {new Date(session.attendance_date).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Student
                <select
                  required
                  value={form.student_id}
                  onChange={(e) => setForm({ ...form, student_id: e.target.value })}
                >
                  <option value="">Select a student</option>
                  {students.map((student) => (
                    <option key={student.student_id} value={student.student_id}>
                      {student.student_number} — {student.first_name} {student.last_name} ({student.section_code || `Section ${student.section_id}`})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Attendance status
                <select
                  value={form.attendance_status}
                  onChange={(e) => setForm({ ...form, attendance_status: e.target.value })}
                >
                  <option>Present</option>
                  <option>Late</option>
                  <option>Absent</option>
                  <option>Excused</option>
                </select>
              </label>

              <label>
                Remarks (optional)
                <textarea
                  rows="3"
                  value={form.remarks}
                  onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                  placeholder="Enter remarks..."
                />
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update Record' : 'Save Record'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
