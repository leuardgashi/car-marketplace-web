import { BrowserRouter as Router } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import AppRoutes from "./routes/AppRoutes"
import "./App.css"
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary"

function App() {
  return (
    <Router>
      <AuthProvider>
        <ErrorBoundary>
          <div className="App">
            <AppRoutes />
          </div>
        </ErrorBoundary>
      </AuthProvider>
    </Router>
  )
}

export default App
