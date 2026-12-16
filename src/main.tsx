import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "./pages/launch-pad.css";

createRoot(document.getElementById("root")!).render(<App />);
