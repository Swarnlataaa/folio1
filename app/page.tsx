"use client";

import { useState } from "react";
import type { CSSProperties, ReactNode, MouseEventHandler } from "react";
import { motion } from "framer-motion";

// -----------------------------------------
// Lightweight UI helpers (no external UI lib)
// -----------------------------------------
interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}
const Card = ({ children, className = "", style = {} }: CardProps) => {
  return (
    <div className={`bg-white ${className}`} style={style}>
      {children}
    </div>
  );
};

interface CardContentProps {
  children: ReactNode;
  className?: string;
}
const CardContent = ({ children, className = "" }: CardContentProps) => {
  return <div className={className}>{children}</div>;
};

interface ButtonProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  className?: string;
  variant?: "default" | "secondary";
}
const Button = ({
  children,
  onClick,
  type = "button",
  className = "",
  variant = "default",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-2xl border shadow ${
        variant === "secondary" ? "bg-gray-100" : "bg-black text-white"
      } ${className}`}
    >
      {children}
    </button>
  );
};

// -----------------------------------------
// Config
// -----------------------------------------
const PHOTO_URL = "/headshot.png";
const GOOGLE_SHEETS_WEBAPP_URL =
  "https://script.google.com/macros/s/PASTE_YOUR_WEBAPP_ID/exec";

// -----------------------------------------
// Component
// -----------------------------------------
export default function DirectorCVSite() {
  const [page, setPage] = useState<"home" | "contact">("home");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<string | null>(null);

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting…");
    try {
      const res = await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("Thanks — your message has been sent.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("Something went wrong. Please try again.");
    }
  };

  const Footer = () => {
    return (
      <footer className="mt-8 text-center text-sm opacity-80">
        <p>© 2025 — All Rights Reserved</p>
      </footer>
    );
  };

  // ---------------------------------------
  // Render (ensure ALL containers close)
  // ---------------------------------------
  return (
    <div className="min-h-screen bg-white flex">
      <div
        className="flex-1 border-8 rounded-3xl m-6 flex flex-col"
        style={{ borderColor: "#C9A227" }}
      >
        <div className="flex-1 p-6 flex flex-col gap-8">
          {page === "home" && (
            <Card className="rounded-2xl">
              <nav className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-serif italic tracking-wide">
                  Dr Priyanka Singh
                </h1>
                <div className="flex gap-2">
                  <Button variant="default" onClick={() => setPage("home")}>
                    Home
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setPage("contact")}
                  >
                    Contact
                  </Button>
                </div>
              </nav>

              <CardContent className="flex flex-col gap-6 p-4">
                <div className="flex flex-col items-center">
                  <div className="relative w-56 h-56 md:w-64 md:h-64">
                    <div className="absolute inset-0 rounded-full blur-2xl opacity-70 bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500" />
                    <div className="relative rounded-full bg-white p-1 shadow-xl">
                      <img
                        src={PHOTO_URL}
                        alt="Director portrait"
                        className="rounded-full w-full h-full object-cover shadow-md"
                      />
                    </div>
                  </div>

                  <Card
                    className="mt-6 border-2 rounded-2xl shadow-sm"
                    style={{ borderColor: "#C9A227" }}
                  >
                    <CardContent className="p-4">
                      <h2 className="text-3xl font-semibold text-center">
                        About Her Career
                      </h2>
                      <p className="mt-3 text-center leading-relaxed">
                        An accomplished academic leader with nearly 24 years of experience in
                        teaching, administration, accreditation, research guidance and
                        institutional development. Currently serving as Director & Professor at
                        Dr. D. Y. Patil Institute of Management and Entrepreneur Development,
                        Pune, providing strategic direction to MBA & MCA programs, managing
                        institutional resources, strengthening quality processes, and fostering
                        a research‑oriented academic environment. 
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold">Career Highlights</h3>
                  <motion.ul
                    className="space-y-3"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.15 }}
                  >
                    <motion.li
                      className="bg-gray-50 rounded-2xl p-3 shadow"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      2022 — Present • Director & Professor, DYPIMED, Pune — Strategic
                      leadership, accreditation, resource administration, regulatory
                      compliance, NAAC/BOS roles, and PhD guidance. 
                    </motion.li>
                    <motion.li
                      className="bg-gray-50 rounded-2xl p-3 shadow"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      2011 — 2022 • Director & Professor, JSPM’s Jayawant Institute of
                      Management Studies — NAAC A Grade achievement, curriculum
                      development, research initiatives, student counselling, institutional
                      growth. 
                    </motion.li>
                    <motion.li
                      className="bg-gray-50 rounded-2xl p-3 shadow"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      2007 — 2011 • HOD & Assistant Professor, RSCOE Pune — Departmental
                      leadership, mentoring, academic planning, university exam duties,
                      faculty supervision. 
                    </motion.li>
                    <motion.li
                      className="bg-gray-50 rounded-2xl p-3 shadow"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      2001 — 2006 • Lecturer (Management) — Teaching Marketing & HR,
                      examinations, mentoring, events, academic coordination across JSPM
                      institutions. 
                    </motion.li>
                    <motion.li
                      className="bg-gray-50 rounded-2xl p-3 shadow"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      1997 — 2004 • Industry Experience — Training Manager, Ambrocia
                      Healthcare & Market Development Executive, Ranbaxy Healthcare —
                      brand strategy, sales planning, channel management, market
                      development. 
                    </motion.li>
                  </motion.ul>
                </div>
              </CardContent>

              <Footer />
            </Card>
          )}

          {page === "contact" && (
            <Card className="rounded-2xl">
              <nav className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-serif italic tracking-wide">
                  Dr Priyanka Singh
                </h1>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setPage("home")}
                  >
                    Home
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => setPage("contact")}
                  >
                    Contact
                  </Button>
                </div>
              </nav>

              <CardContent className="p-6 space-y-4">
                <h2 className="text-3xl font-semibold text-center">Contact</h2>
                <p className="text-center opacity-80">
                  Send a message — submissions are saved to Google Sheets.
                </p>

                <form onSubmit={submitForm} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className="w-full rounded-2xl border p-3"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-2xl border p-3"
                  />
                  <textarea
                    required
                    placeholder="Message"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full rounded-2xl border p-3 h-32"
                  />
                  <Button type="submit" className="rounded-2xl w-full">
                    Send Message
                  </Button>
                </form>

                {status && (
                  <p className="text-center text-sm">{status}</p>
                )}
              </CardContent>

              <Footer />
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
