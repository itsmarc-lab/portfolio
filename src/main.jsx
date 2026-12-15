/* =====================================================================
   main.jsx: the entry point. Starts React and puts <App/> inside
   <div id="root"> from index.html (replacing the loading skeleton).
   ===================================================================== */
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// NOTE: the stylesheet (src/index.css) is linked directly in index.html, so the very first paint is already styled.

createRoot(document.getElementById("root")).render(<App />);
