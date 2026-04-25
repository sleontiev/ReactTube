import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./ui/index.css"
import { ThemeProvider } from "@/app/providers/theme-provider.tsx"
import App from "./ui/App"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)
