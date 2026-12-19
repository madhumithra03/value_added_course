
import React from "react";

export default function App() {
  return (
    <div className="yuga">
      <nav className="navbar">
        <div className="logo">🌿 YUGA <span>LIFEOS</span></div>
        <div className="links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#resources">Resources</a>
          <button onClick={() => alert("Sign In coming soon!")}>
            Sign In
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="leaf">🌱</div>
        <p className="tagline">A PERSONAL LIFE OPERATING SYSTEM</p>
        <h1>YUGA</h1>
        <h2>A New Era of Living</h2>
        <p className="description">
          Organise your tasks, build better habits, track your goals
          and create a balanced life — all in one place.
        </p>
        <button
          className="start"
          onClick={() => alert("Welcome to YUGA!")}
        >
          Get Started →
        </button>
      </section>

      <section className="about" id="about">
        <p className="tagline">LIVE WITH INTENTION</p>
        <h2>One space for your whole life.</h2>
        <p>Everything you need to organise your everyday life.</p>

        <div className="cards" id="resources">
          <article><h3>✓ Smart Tasks</h3><p>Manage your daily tasks and priorities.</p></article>
          <article><h3>▦ Smart Calendar</h3><p>Plan your days and important events.</p></article>
          <article><h3>♡ Habit Tracker</h3><p>Build positive daily routines.</p></article>
          <article><h3>₹ Expense Tracker</h3><p>Understand your spending habits.</p></article>
          <article><h3>✎ Smart Notes</h3><p>Keep your thoughts and ideas together.</p></article>
          <article><h3>◎ Goal Tracker</h3><p>Turn your dreams into achievable goals.</p></article>
        </div>
      </section>

      <footer>YUGA LIFEOS · A New Era of Living</footer>
    </div>
  );
}
