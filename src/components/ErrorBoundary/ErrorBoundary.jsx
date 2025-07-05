import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import "./ErrorBoundary.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
  }

  resetError = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <>
          <Navbar />
          <div className="error-page">
            <div className="error-container">
              <div className="error-icon">
                <FaExclamationTriangle size={48} color="#FFA500" />
              </div>
              <h1 className="error-title">Something went wrong</h1>
              <p className="error-message">
                We're sorry, but something unexpected happened. Please try
                refreshing the page.
              </p>
              <div className="error-actions">
                <button
                  onClick={() => window.location.reload()}
                  className="btn-refresh"
                >
                  Refresh Page
                </button>
                <button onClick={this.resetError} className="btn-retry">
                  Try Again
                </button>
              </div>

              {process.env.NODE_ENV === "development" && (
                <details className="error-details">
                  <summary>Error Details (Development)</summary>
                  <div className="error-stack">
                    <pre>{this.state.error?.toString()}</pre>
                    <pre>{this.state.errorInfo?.componentStack}</pre>
                  </div>
                </details>
              )}
            </div>
          </div>
          <Footer />
        </>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
