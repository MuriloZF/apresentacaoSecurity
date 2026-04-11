import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://965f81932d98c1bca53efe6850e500cb@o4510834853937152.ingest.us.sentry.io/4511198404935680",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true
});
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Sentry.ErrorBoundary fallback={"An error has occurred"}>
        <App />
    </Sentry.ErrorBoundary>
  </StrictMode>,
)

