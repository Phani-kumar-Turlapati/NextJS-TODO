"use client";
import React from "react";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        padding: "1rem",
        background: "#222",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1>NextJS TODO</h1>

      {user ? (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span>Welcome, {user.email}</span>
          <button
            onClick={logout}
            style={{
              padding: "0.4rem 0.8rem",
              background: "#f87171",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <span>Not logged in</span>
      )}
    </header>
  );
};

export default Header;
