import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Suppress MetaMask and other extension errors that don't affect the app
window.addEventListener('error', (event) => {
  if (event.error?.message?.includes('MetaMask') || 
      event.filename?.includes('chrome-extension://') ||
      event.filename?.includes('moz-extension://')) {
    event.preventDefault();
    return false;
  }
});

window.addEventListener('unhandledrejection', (event) => {
  if (event.reason?.message?.includes('MetaMask') ||
      event.reason?.stack?.includes('chrome-extension://') ||
      event.reason?.stack?.includes('moz-extension://')) {
    event.preventDefault();
    return false;
  }
});

createRoot(document.getElementById("root")!).render(<App />);
