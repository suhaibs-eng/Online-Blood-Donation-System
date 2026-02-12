import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiFetch } from '../api'

const DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
  'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram',
  'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
]

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [err, setErr] = useState('')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    apiFetch('/auth/me')
      .then(d => {
        if (mounted) {
          setUser(d.user)
          setForm(d.user)
        }
      })
      .catch(e => {
        if (mounted) {
          if (e.message === 'No token' || e.message === 'Invalid token') {
            navigate('/')
          } else {
            setErr(e.message || 'Failed to load')
          }
        }
      })
    return () => { mounted = false }
  }, [navigate])

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const data = await apiFetch('/auth/me', {
        method: 'PUT',
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          blood_group: form.blood_group,
          district: form.district,
          is_donor: form.is_donor,
          available: form.available
        })
      })
      setUser(data.user)
      setForm(data.user)
      setEditing(false)
    } catch (e) {
      setErr(e.message || 'Failed to update')
    } finally {
      setSaving(false)
    }
  }

  if (err) return (
    <div className="page-container">
      <div className="card">
        <div className="alert alert-error">Error: {err}</div>
        <button onClick={() => navigate('/')} className="btn btn-primary">Go to Login</button>
      </div>
    </div>
  )

  if (!user) return (
    <div className="page-container">
      <div className="card loading-card">
        <div className="spinner"></div>
        <p>Loading your profile...</p>
      </div>
    </div>
  )

  return (
    <div className="page-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}! 👋</h1>
        <p className="subtitle">Manage your profile and find blood donors</p>
      </div>

      <div className="dashboard-grid">
        {/* Profile Card */}
        <div className="card profile-card">
          <div className="card-title">
            <h3>👤 My Profile</h3>
            {!editing && (
              <button onClick={() => setEditing(true)} className="btn btn-sm btn-outline">
                Edit
              </button>
            )}
          </div>

          {editing ? (
            <div className="profile-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  value={form.name || ''}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  value={form.phone || ''}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Blood Group</label>
                <select
                  value={form.blood_group || ''}
                  onChange={e => setForm({ ...form, blood_group: e.target.value })}
                >
                  <option value="">Select</option>
                  {BLOOD_GROUPS.map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>District</label>
                <select
                  value={form.district || ''}
                  onChange={e => setForm({ ...form, district: e.target.value })}
                >
                  <option value="">Select</option>
                  {DISTRICTS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={form.is_donor || false}
                    onChange={e => setForm({ ...form, is_donor: e.target.checked })}
                  />
                  I am willing to donate blood
                </label>
              </div>
              {form.is_donor && (
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={form.available || false}
                      onChange={e => setForm({ ...form, available: e.target.checked })}
                    />
                    Currently available for donation
                  </label>
                </div>
              )}
              <div className="btn-group">
                <button onClick={handleSave} className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button onClick={() => { setEditing(false); setForm(user) }} className="btn btn-outline">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <div className="info-row">
                <span className="info-label">Email</span>
                <span className="info-value">{user.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Phone</span>
                <span className="info-value">{user.phone || '—'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Blood Group</span>
                <span className="info-value blood-group-badge">{user.blood_group || '—'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">District</span>
                <span className="info-value">{user.district || '—'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Donor Status</span>
                <span className={`info-value status-badge ${user.is_donor ? 'status-donor' : 'status-not-donor'}`}>
                  {user.is_donor ? '✓ Registered Donor' : 'Not a Donor'}
                </span>
              </div>
              {user.is_donor && (
                <div className="info-row">
                  <span className="info-label">Availability</span>
                  <span className={`info-value status-badge ${user.available ? 'status-available' : 'status-unavailable'}`}>
                    {user.available ? '🟢 Available' : '🔴 Not Available'}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Actions Card */}
        <div className="card actions-card">
          <h3>🚀 Quick Actions</h3>
          <div className="action-buttons">
            <Link to="/find-donors" className="action-btn">
              <span className="action-icon">🔍</span>
              <span className="action-text">Find Donors</span>
              <span className="action-desc">Search donors by district</span>
            </Link>
            {!user.is_donor && (
              <button onClick={() => setEditing(true)} className="action-btn">
                <span className="action-icon">❤️</span>
                <span className="action-text">Become a Donor</span>
                <span className="action-desc">Register to save lives</span>
              </button>
            )}
            <button onClick={logout} className="action-btn action-logout">
              <span className="action-icon">🚪</span>
              <span className="action-text">Logout</span>
              <span className="action-desc">Sign out of your account</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
