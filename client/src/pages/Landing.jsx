import React from "react";
import { Link } from "react-router-dom";
import { Wifi, Lightbulb, BookOpen, Home } from "lucide-react";
import Button from "../components/ui/Button";

const issueTypes = [
  { icon: Wifi, label: "WiFi & network", dept: "IT Department" },
  { icon: Lightbulb, label: "Fans, lights & wiring", dept: "Maintenance" },
  { icon: BookOpen, label: "Books & library accounts", dept: "Library" },
  { icon: Home, label: "Hostel rooms & facilities", dept: "Hostel Administration" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
        <p className="font-display text-2xl text-ink">CampusCare</p>
        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link to="/register">
            <Button variant="accent">Create account</Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-10 text-center md:pt-20">
        <p className="text-sm text-slate">Campus issue &amp; service desk</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-6xl">
          Report it once. We'll route it to the right department.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-ink-light">
          No more chasing WhatsApp groups or waiting in the warden's office. Log the issue,
          watch it move from new to resolved, and rate the fix when it's done.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/register">
            <Button variant="primary" className="px-6 py-3">
              Report an issue
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="outline" className="px-6 py-3">
              I already have an account
            </Button>
          </Link>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/40">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <p className="mb-6 font-display text-2xl text-ink">What gets handled here</p>
          <div className="grid grid-cols-1 gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {issueTypes.map(({ icon: Icon, label, dept }) => (
              <div key={label} className="bg-paper p-6">
                <Icon size={22} className="text-marigold" />
                <p className="mt-3 text-sm font-medium text-ink">{label}</p>
                <p className="mt-1 text-xs text-ink-faint">{dept}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-6 font-display text-2xl text-ink">How it moves</p>
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-5">
          {["New", "Assigned", "In progress", "Resolved", "Closed"].map((step, i) => (
            <li key={step} className="border-t-2 border-ink/15 pt-3">
              <p className="font-display text-xl text-ink">{step}</p>
              <p className="mt-1 text-xs text-ink-faint">
                {i === 0 && "You submit the issue"}
                {i === 1 && "Routed automatically"}
                {i === 2 && "Staff picks it up"}
                {i === 3 && "Fix is logged"}
                {i === 4 && "You confirm and rate it"}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="border-t border-ink/10 px-6 py-8 text-center text-xs text-ink-faint">
        CampusCare — a campus service desk for KIET Group of Institutions.
      </footer>
    </div>
  );
}
