import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import api from "../../../services/Api";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiShield,
  FiCheckCircle,
  FiXCircle,
  FiCalendar,
  FiEdit3,
  FiSave,
  FiX,
  FiLock,
} from "react-icons/fi";
import "./UserProfile.css";

const ROLE_MAP = {
  1: "Admin",
  2: "User",
  3: "Dealer",
  95: "SuperAdmin",
};

const ROLE_OPTIONS = [
  { value: 1, label: "Admin" },
  { value: 2, label: "User" },
  { value: 3, label: "Dealer" },
  { value: 95, label: "SuperAdmin" },
];

const UserProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) {
        setError("User not logged in.");
        setLoading(false);
        return;
      }
      try {
        const res = await api.get(`/User/${user.id}`);
        setProfile(res.data);
        setForm({
          fullName: res.data.fullName || "",
          email: res.data.email || "",
          password: "",
          phoneNumber: res.data.phoneNumber || "",
          roleId: res.data.roleId || 2,
          isActive: res.data.isActive ?? true,
        });
      } catch (err) {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleEdit = () => {
    setEditMode(true);
    setSuccess(null);
    setError(null);
  };

  const handleCancel = () => {
    setEditMode(false);
    setSuccess(null);
    setError(null);
    setForm({
      fullName: profile.fullName || "",
      email: profile.email || "",
      password: "",
      phoneNumber: profile.phoneNumber || "",
      roleId: profile.roleId || 2,
      isActive: profile.isActive ?? true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const payload = {
        ...form,
        password: form.password || undefined,
      };
      const res = await api.put(`/User/UpdateUser/${user.id}`, payload);
      setSuccess("Profile updated successfully!");
      setEditMode(false);
      setProfile((prev) => ({ ...prev, ...form }));
    } catch (err) {
      setError("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="user-profile">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <div className="loading-text">Loading your profile...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-profile">
        <div className="error-container">
          <FiXCircle className="error-icon" />
          <div className="error-text">{error}</div>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="user-profile">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">{getInitials(profile.fullName)}</div>
        <h2>{profile.fullName || "User Profile"}</h2>
        <div className="profile-subtitle">
          {ROLE_MAP[profile.roleId] || "User"} • Member since{" "}
          {profile.createdAt
            ? new Date(profile.createdAt).getFullYear()
            : "2024"}
        </div>
      </div>

      {/* Profile Content */}
      <div className="profile-content">
        {success && <div className="success-msg">{success}</div>}
        {error && <div className="error-msg">{error}</div>}

        {editMode ? (
          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label className="field-label">
                  <FiUser className="field-icon" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  disabled={saving}
                  required
                  className="form-input"
                  placeholder="Enter your full name"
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
                  value={form.email}
                  onChange={handleChange}
                  disabled={saving}
                  required
                  className="form-input"
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  <FiPhone className="field-icon" />
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  disabled={saving}
                  className="form-input"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-field">
                <label className="field-label">
                  <FiShield className="field-icon" />
                  Role
                </label>
                <select
                  name="roleId"
                  value={form.roleId}
                  onChange={handleChange}
                  disabled={saving}
                  className="form-select"
                >
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full-width">
                <label className="field-label">
                  <FiLock className="field-icon" />
                  New Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  disabled={saving}
                  className="form-input"
                  placeholder="Leave blank to keep current password"
                />
              </div>

              <div className="form-field full-width">
                <div className="checkbox-field">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={form.isActive}
                    onChange={handleChange}
                    disabled={saving}
                    className="checkbox-input"
                    id="isActive"
                  />
                  <label htmlFor="isActive" className="checkbox-label">
                    Account is active and can access the system
                  </label>
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="action-btn btn-secondary"
              >
                <FiX />
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="action-btn btn-success"
              >
                <FiSave />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-display">
            <div className="info-grid">
              <div className="info-card">
                <div className="info-label">
                  <FiUser />
                  Full Name
                </div>
                <div className="info-value">
                  {profile.fullName || "Not provided"}
                </div>
              </div>

              <div className="info-card">
                <div className="info-label">
                  <FiMail />
                  Email Address
                </div>
                <div className="info-value">
                  {profile.email || "Not provided"}
                </div>
              </div>

              <div className="info-card">
                <div className="info-label">
                  <FiPhone />
                  Phone Number
                </div>
                <div className="info-value">
                  {profile.phoneNumber || "Not provided"}
                </div>
              </div>

              <div className="info-card">
                <div className="info-label">
                  <FiShield />
                  Role
                </div>
                <div className="info-value">
                  <span className="role-badge">
                    {ROLE_MAP[profile.roleId] || "Unknown"}
                  </span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-label">
                  <FiCheckCircle />
                  Verification Status
                </div>
                <div className="info-value">
                  <span
                    className={`status-badge ${
                      profile.isVerified
                        ? "status-verified"
                        : "status-unverified"
                    }`}
                  >
                    {profile.isVerified ? (
                      <>
                        <FiCheckCircle />
                        Verified
                      </>
                    ) : (
                      <>
                        <FiXCircle />
                        Unverified
                      </>
                    )}
                  </span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-label">
                  <FiCheckCircle />
                  Account Status
                </div>
                <div className="info-value">
                  <span
                    className={`status-badge ${
                      profile.isActive ? "status-active" : "status-inactive"
                    }`}
                  >
                    {profile.isActive ? (
                      <>
                        <FiCheckCircle />
                        Active
                      </>
                    ) : (
                      <>
                        <FiXCircle />
                        Inactive
                      </>
                    )}
                  </span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-label">
                  <FiCalendar />
                  Member Since
                </div>
                <div className="info-value">
                  {profile.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Unknown"}
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <button onClick={handleEdit} className="action-btn btn-primary">
                <FiEdit3 />
                Edit Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
