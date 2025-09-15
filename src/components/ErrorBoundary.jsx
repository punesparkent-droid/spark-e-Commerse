// src/components/ErrorBoundary.jsx
import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
    this.setState({ error, info });
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{padding:20}}>
          <h2 style={{color:"#b91c1c"}}>App crashed — runtime error</h2>
          <pre style={{whiteSpace:"pre-wrap", background:"#111827", color:"#fff", padding:12, borderRadius:8}}>
            {String(this.state.error && this.state.error.message)}
          </pre>
          <details style={{marginTop:12}}>
            <summary>Stack / info</summary>
            <pre style={{whiteSpace:"pre-wrap"}}>{String(this.state.info && this.state.info.componentStack)}</pre>
          </details>
          <p style={{marginTop:12}}>Open DevTools (F12) → Console for full trace.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
