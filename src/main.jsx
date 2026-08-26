import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) {
      return <div style={{fontFamily:"system-ui, sans-serif",maxWidth:760,margin:"80px auto",padding:24,lineHeight:1.6}}>
        <h1>वेबसाइट सुरू करता आली नाही.</h1>
        <p>कृपया प्रकल्प <strong>npm run dev</strong> वापरून सुरू करा आणि पुन्हा प्रयत्न करा.</p>
        <details><summary>तांत्रिक माहिती</summary><pre style={{whiteSpace:"pre-wrap"}}>{String(this.state.error?.stack || this.state.error)}</pre></details>
      </div>;
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppErrorBoundary>
  </React.StrictMode>
);
