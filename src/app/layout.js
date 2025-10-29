"use client";

import { Provider } from "react-redux";
import { store } from "../redux/store";
import "./globals.css";

// Import the AuthProvider (for Firebase authentication)
import { AuthProvider } from "../context/AuthContext";

// Import the Header component
import Header from "../components/Header";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Redux Provider makes the Redux store available throughout the app */}
        <Provider store={store}>
          {/* AuthProvider provides Firebase user authentication state */}
          <AuthProvider>
            {/* Header visible on all pages */}
            <Header />
            {/* Main page content */}
            <main style={{ padding: "1rem" }}>{children}</main>
          </AuthProvider>
        </Provider>
      </body>
    </html>
  );
}