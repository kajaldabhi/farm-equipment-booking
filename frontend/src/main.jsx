// React is the core library we are using to build our user interface
import { StrictMode } from "react";
// react-dom is what connects our React code to the actual HTML web page
import { createRoot } from "react-dom/client";
// BrowserRouter enables "routing" (moving between pages like /login and /home without reloading the browser)
import { BrowserRouter } from "react-router-dom";
// App is our main "container" component that holds all other pages
import App from "./App";
// Import our global CSS styles (like Tailwind)
import "./index.css";

// This tells React to find the <div id="root"> inside our public/index.html file
// and inject our entire React application into it!
createRoot(document.getElementById("root")).render(
  // StrictMode is a tool for highlighting potential problems in an application during development.
  // It intentionally runs some functions twice to help catch bugs.
  <StrictMode>
    {/* BrowserRouter must wrap our App so that routing works everywhere inside it */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
