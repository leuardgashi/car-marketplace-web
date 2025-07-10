import { useState, useEffect } from "react"
import { useAuth } from "../../contexts/AuthContext"
import api from "../../services/Api"
import { FiEdit3, FiSave, FiX, FiGlobe, FiPhone, FiFileText, FiHash, FiMail, FiPlus } from "react-icons/fi"
import { FaRegBuilding } from "react-icons/fa";
import "./DealerDashboard.css"

const DealerDashboard = () => {
  const { user } = useAuth()
  const currentUserId = user?.id
  const [dealers, setDealers] = useState([])
  const [editingDealer, setEditingDealer] = useState(null)
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("success")

  useEffect(() => {
    const fetchDealers = async () => {
      setLoading(true)
      try {
        const res = await api.get("/Dealer")
        // Filter dealers where userId matches current user
        const userDealers = res.data.filter((dealer) => dealer.userId === currentUserId)
        setDealers(userDealers)
      } catch (err) {
        setMessage("Failed to load dealers.")
        setMessageType("error")
      } finally {
        setLoading(false)
      }
    }
    if (currentUserId) fetchDealers()
  }, [currentUserId])

  const handleEditClick = (dealer) => {
    setEditingDealer(dealer)
    setForm({ ...dealer })
    setMessage("")
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")
    try {
      await api.put(`/Dealer/UpdateDealer/${editingDealer.id}`, form)
      setMessage("Dealer updated successfully!")
      setMessageType("success")
      // Update local list
      setDealers((prev) => prev.map((d) => (d.id === editingDealer.id ? { ...d, ...form } : d)))
      setEditingDealer(null)
    } catch (err) {
      setMessage("Failed to update dealer.")
      setMessageType("error")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setEditingDealer(null)
    setMessage("")
  }

  return (
    <div className="dealer-dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="dashboard-icon">
          <FaRegBuilding />
        </div>
        <h2>Dealer Dashboard</h2>
        <div className="dashboard-subtitle">Manage your dealership information and settings</div>
      </div>

      {/* Dashboard Content */}
      <div className="dashboard-content">
        {loading && !editingDealer && (
          <div className="dealer-loading">
            <div className="loading-spinner"></div>
            <div className="loading-text">Loading your dealerships...</div>
          </div>
        )}

        {message && <div className={`dealer-message ${messageType === "error" ? "error" : ""}`}>{message}</div>}

        {!loading && dealers.length === 0 && !editingDealer && (
          <div className="empty-state">
            <div className="empty-icon">
              <FaRegBuilding />
            </div>
            <h3 className="empty-title">No Dealerships Found</h3>
            <p className="empty-description">
              You don't have any dealerships registered yet. Contact support to set up your first dealership.
            </p>
            <a href="/contact" className="empty-action">
              <FiPlus />
              Contact Support
            </a>
          </div>
        )}

        {!loading && dealers.length > 0 && (
          <ul className="dealer-list">
            {dealers.map((dealer) => (
              <li key={dealer.id} className="dealer-item">
                <div className="dealer-info">
                  <div className="dealer-details">
                    <h3 className="dealer-company-name">{dealer.companyName || "Unnamed Dealership"}</h3>
                    <p className="dealer-description">{dealer.description || "No description provided"}</p>
                    <div className="dealer-meta">
                      {dealer.website && (
                        <div className="dealer-meta-item">
                          <FiGlobe className="dealer-meta-icon" />
                          <span>{dealer.website}</span>
                        </div>
                      )}
                      {dealer.phoneNumber && (
                        <div className="dealer-meta-item">
                          <FiPhone className="dealer-meta-icon" />
                          <span>{dealer.phoneNumber}</span>
                        </div>
                      )}
                      {dealer.email && (
                        <div className="dealer-meta-item">
                          <FiMail className="dealer-meta-icon" />
                          <span>{dealer.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="dealer-actions">
                    <button onClick={() => handleEditClick(dealer)} className="dealer-edit-btn">
                      <FiEdit3 />
                      Edit
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {editingDealer && (
          <form className="dealer-edit-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Edit Dealership</h3>
              <div className="form-header-line"></div>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label className="field-label">
                  <FaRegBuilding className="field-icon" />
                  Company Name
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={form.companyName || ""}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter company name"
                  required
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  <FiGlobe className="field-icon" />
                  Website
                </label>
                <input
                  type="url"
                  name="website"
                  value={form.website || ""}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="https://www.example.com"
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  <FiPhone className="field-icon" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={form.phoneNumber || ""}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter phone number"
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  <FiMail className="field-icon" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email || ""}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter email address"
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  <FiHash className="field-icon" />
                  Tax ID
                </label>
                <input
                  type="text"
                  name="taxId"
                  value={form.taxId || ""}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter tax identification number"
                />
              </div>

              <div className="form-field full-width">
                <label className="field-label">
                  <FiFileText className="field-icon" />
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description || ""}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Describe your dealership, services, and specialties..."
                  rows={4}
                />
              </div>
            </div>

            <div className="dealer-edit-actions">
              <button type="button" onClick={handleCancel} className="action-btn btn-secondary" disabled={loading}>
                <FiX />
                Cancel
              </button>
              <button type="submit" disabled={loading} className="action-btn btn-primary">
                <FiSave />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default DealerDashboard
