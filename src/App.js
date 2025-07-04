import { BrowserRouter as Router } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import AppRoutes from "./routes/AppRoutes"
import "./App.css"
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary"

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <div className="App">
            <AppRoutes />
          </div>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  )
}

export default App
