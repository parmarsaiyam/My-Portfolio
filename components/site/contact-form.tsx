"use client"

import { useState } from "react"

import { TILE } from "./site-config"

const TO = "parmarsaiyam.in@gmail.com"

export function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const send = () => {
    const subject = name ? `Portfolio enquiry from ${name}` : "Portfolio enquiry"
    const body = message + (email ? `\n\n--\n${name}\n${email}` : "")
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="sp-contact-panel" style={{ animation: "rv .8s .08s cubic-bezier(.2,.7,.2,1) both" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
        <span
          className="sp-iconbox sp-iconbox-sm"
          style={TILE.blue}
        >
          <i className="ph-fill ph-chat-teardrop-text" aria-hidden="true" />
        </span>
        <h2 style={{ fontSize: "19px", fontWeight: 700, letterSpacing: "-0.025em", margin: 0 }}>
          Send a message
        </h2>
      </div>

      <form
        style={{ display: "grid", gap: "18px" }}
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
      >
        <label className="sp-field">
          <span>Name</span>
          <input
            type="text"
            className="sp-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </label>
        <label className="sp-field">
          <span>Email</span>
          <input
            type="email"
            className="sp-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </label>
        <label className="sp-field">
          <span>Message</span>
          <textarea
            rows={5}
            className="sp-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What are you working on?"
            required
            aria-describedby="sp-form-note"
          />
        </label>
        <button type="submit" className="sp-send">
          Send Message
          <i className="ph-fill ph-paper-plane-tilt" aria-hidden="true" />
        </button>
        <p
          id="sp-form-note"
          style={{ margin: 0, fontSize: "var(--step-000)", color: "var(--faint)", textAlign: "center" }}
        >
          Opens your email client with the message ready to send, addressed to {TO}.
        </p>
      </form>
    </div>
  )
}
