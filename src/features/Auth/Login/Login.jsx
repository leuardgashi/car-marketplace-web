import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import "./Login.css"

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || "/"

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields")
      setIsLoading(false)
      return
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address")
      setIsLoading(false)
      return
    }

    const result = await login(formData)

    if (result.success) {
      navigate(from, { replace: true })
    } else {
      setError(result.error)
    }

    setIsLoading(false)
  }

  return (
    <div className="login-page">
      <nav className="navbar">
        <div className="nav-logo">CarHub</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cars">Cars</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
      </nav>

      <div className="login-container">
        <h2 className="login-title">Sign in to your account</h2>
        <p className="login-subtitle">
          Or <Link to="/register" className="link-highlight">create a new account</Link>
        </p>

        {error && (
          <div className="error-box">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-extra">
            <label>
              <input type="checkbox" name="remember-me" /> Remember me
            </label>
            <Link to="/forgot-password" className="link-highlight">Forgot your password?</Link>
          </div>

          <button type="submit" disabled={isLoading} className="login-button">
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
