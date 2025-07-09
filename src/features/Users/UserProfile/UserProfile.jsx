import React, { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import api from "../../../services/Api";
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
        password: form.password || undefined, // Only send if not empty
      };
      const res = await api.put(`/User/UpdateUser/${user.id}`, payload);
      setSuccess("Profile updated successfully.");
      setEditMode(false);
      setProfile((prev) => ({ ...prev, ...form }));
    } catch (err) {
      setError("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="user-profile">Loading...</div>;
  if (error) return <div className="user-profile error">{error}</div>;
  if (!profile) return null;

  return (
    <div className="user-profile">
      <h2>User Profile</h2>
      {success && <div className="success-msg">{success}</div>}
      {editMode ? (
        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="profile-row">
            <label className="label">Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              disabled={saving}
              required
            />
          </div>
          <div className="profile-row">
            <label className="label">Email:</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              disabled={saving}
              required
            />
          </div>
          <div className="profile-row">
            <label className="label">Password:</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              disabled={saving}
              placeholder="Leave blank to keep current"
            />
          </div>
          <div className="profile-row">
            <label className="label">Phone Number:</label>
            <input
              type="text"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              disabled={saving}
            />
          </div>
          <div className="profile-row">
            <label className="label">Role:</label>
            <select
              name="roleId"
              value={form.roleId}
              onChange={handleChange}
              disabled={saving}
            >
              {ROLE_OPTIONS.map((role) => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>
          <div className="profile-row">
            <label className="label">Active:</label>
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
              disabled={saving}
            />
          </div>
          <div className="profile-actions">
            <button type="submit" disabled={saving} className="save-btn">
              {saving ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={handleCancel} disabled={saving} className="cancel-btn">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="profile-row">
            <span className="label">Full Name:</span>
            <span>{profile.fullName || "-"}</span>
          </div>
          <div className="profile-row">
            <span className="label">Email:</span>
            <span>{profile.email || "-"}</span>
          </div>
          <div className="profile-row">
            <span className="label">Phone Number:</span>
            <span>{profile.phoneNumber || "-"}</span>
          </div>
          <div className="profile-row">
            <span className="label">Role:</span>
            <span>{ROLE_MAP[profile.roleId] || "Unknown"}</span>
          </div>
          <div className="profile-row">
            <span className="label">Verified:</span>
            <span>{profile.isVerified ? "Yes" : "No"}</span>
          </div>
          <div className="profile-row">
            <span className="label">Active:</span>
            <span>{profile.isActive ? "Yes" : "No"}</span>
          </div>
          <div className="profile-row">
            <span className="label">Joined:</span>
            <span>{profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "-"}</span>
          </div>
          <div className="profile-actions">
            <button onClick={handleEdit} className="edit-btn">Edit</button>
          </div>
        </>
      )}
    </div>
  );
};

export default UserProfile;
