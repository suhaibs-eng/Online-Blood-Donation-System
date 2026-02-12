import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../api'

const DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
  'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram',
  'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
]

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function FindDonors() {
  const [district, setDistrict] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [donors, setDonors] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [err, setErr] = useState('')

  const searchDonors = async () => {
    setLoading(true)
    setErr('')
    setSearched(true)
    try {
      const params = new URLSearchParams()
      if (district) params.append('district', district)
      if (bloodGroup) params.append('blood_group', bloodGroup)
      
      const data = await apiFetch(`/donors?${params.toString()}`)
      setDonors(data.donors || [])
    } catch (e) {
      setErr(e.message || 'Failed to search donors')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    searchDonors()
  }

  // Load all donors on mount
  useEffect(() => {
    searchDonors()
  }, [])

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🔍 Find Blood Donors</h1>
        <p className="subtitle">Search for available blood donors in your district</p>
      </div>

      {/* Search Filters */}
      <div className="card search-card">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-filters">
            <div className="form-group">
              <label>District</label>
              <select value={district} onChange={e => setDistrict(e.target.value)}>
                <option value="">All Districts</option>
                {DISTRICTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Blood Group</label>
              <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
                <option value="">All Blood Groups</option>
                {BLOOD_GROUPS.map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary search-btn" disabled={loading}>
              {loading ? 'Searching...' : '🔍 Search'}
            </button>
          </div>
        </form>
      </div>

      {err && <div className="alert alert-error">{err}</div>}

      {/* Results */}
      {searched && !loading && (
        <div className="results-section">
          <div className="results-header">
            <h2>
              {donors.length > 0 
                ? `Found ${donors.length} Available Donor${donors.length > 1 ? 's' : ''}`
                : 'No Donors Found'
              }
            </h2>
            {district && <span className="filter-tag">📍 {district}</span>}
            {bloodGroup && <span className="filter-tag">🩸 {bloodGroup}</span>}
          </div>

          {donors.length > 0 ? (
            <div className="donors-grid">
              {donors.map(donor => (
                <div key={donor.id} className="donor-card">
                  <div className="donor-avatar">
                    {donor.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="donor-info">
                    <h3 className="donor-name">{donor.name}</h3>
                    <div className="donor-blood-group">{donor.blood_group || '—'}</div>
                  </div>
                  <div className="donor-details">
                    <div className="donor-detail">
                      <span className="detail-icon">📍</span>
                      <span>{donor.district || 'District not specified'}</span>
                    </div>
                    <div className="donor-detail">
                      <span className="detail-icon">📧</span>
                      <span>{donor.email}</span>
                    </div>
                    {donor.phone && (
                      <div className="donor-detail">
                        <span className="detail-icon">📱</span>
                        <span>{donor.phone}</span>
                      </div>
                    )}
                  </div>
                  <div className="donor-actions">
                    {donor.phone && (
                      <a href={`tel:${donor.phone}`} className="btn btn-primary btn-sm">
                        📞 Call
                      </a>
                    )}
                    <a href={`mailto:${donor.email}`} className="btn btn-outline btn-sm">
                      ✉️ Email
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">😔</div>
              <h3>No donors found</h3>
              <p>Try changing your search filters or check back later.</p>
              <Link to="/register" className="btn btn-primary">
                Become a Donor
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Back to Dashboard */}
      <div className="page-footer">
        <Link to="/dashboard" className="btn btn-outline">
          ← Back to Dashboard
        </Link>
        <Link to="/" className="btn btn-outline">
          🏠 Home
        </Link>
      </div>
    </div>
  )
}
