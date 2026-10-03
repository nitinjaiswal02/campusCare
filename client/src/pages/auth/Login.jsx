import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Field, Input } from "../../components/ui/Field";
import Button from "../../components/ui/Button";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const routeByRole = (role) => {
    if (role === "ADMIN") return "/admin";
    if (role === "STAFF") return "/staff";
    return "/student";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(routeByRole(user.role));
    } catch (err) {
      setError(err.response?.data?.message || "Could not log in. Check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="font-display text-2xl text-ink">
          CampusCare
        </Link>
        <h1 className="mt-6 font-display text-3xl text-ink">Log in</h1>
        <p className="mt-1 text-sm text-ink-faint">Track and manage your campus issues.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Field label="Email">
            <Input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@campuscare.com"
            />
          </Field>
          <Field label="Password">
            <Input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
          </Field>

          {error && <p className="text-sm text-rust">{error}</p>}

          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Logging in…" : "Log in"}
          </Button>
        </form>

        <p className="mt-6 text-sm text-ink-faint">
          New here?{" "}
          <Link to="/register" className="text-slate underline underline-offset-2">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
