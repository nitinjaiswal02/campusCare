import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { issueService } from "../../services";
import { useAuth } from "../../context/AuthContext";
import { Field, Input, Textarea, Select } from "../../components/ui/Field";
import Button from "../../components/ui/Button";
import { CATEGORY_OPTIONS, SUBCATEGORY_OPTIONS } from "../../utils/meta";

const initialState = {
  title: "",
  description: "",
  category: "Auto Detect",
  subcategory: "",
  urgency: "Medium",
  studentsAffected: "1-10",
  block: "",
  building: "",
  room: "",
};

export default function CreateIssue() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const basePath = user?.role === "STAFF" ? "/staff/issues" : "/student/issues";
  const [form, setForm] = useState(initialState);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const subcategoryOptions = SUBCATEGORY_OPTIONS[form.category] || [];

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("category", form.category);
      fd.append("subcategory", form.subcategory);
      fd.append("urgency", form.urgency);
      fd.append("studentsAffected", form.studentsAffected);
      fd.append("location[block]", form.block);
      fd.append("location[building]", form.building);
      fd.append("location[room]", form.room);
      if (image) fd.append("image", image);

      const res = await issueService.create(fd);
      navigate(`${basePath}/${res.data.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit the issue.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-display text-2xl text-ink">Report an issue</p>
      <p className="mt-1 text-sm text-ink-faint">
        Tell us what's wrong. We'll route it to the right department and calculate its priority
        automatically.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <Field label="Title">
          <Input required value={form.title} onChange={handleChange("title")} placeholder="e.g. WiFi not working in hostel Block A" />
        </Field>

        <Field label="Description">
          <Textarea
            required
            value={form.description}
            onChange={handleChange("description")}
            placeholder="What's happening, since when, and where?"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Category" hint="Leave on Auto Detect and we'll figure it out from your description">
            <Select value={form.category} onChange={handleChange("category")}>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Subcategory" hint="Optional">
            <Select value={form.subcategory} onChange={handleChange("subcategory")}>
              <option value="">—</option>
              {subcategoryOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Urgency">
            <Select value={form.urgency} onChange={handleChange("urgency")}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Select>
          </Field>
          <Field label="Students affected">
            <Select value={form.studentsAffected} onChange={handleChange("studentsAffected")}>
              <option value="1-10">1–10</option>
              <option value="11-50">11–50</option>
              <option value="51-100">51–100</option>
              <option value="More than 100">More than 100</option>
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Field label="Block">
            <Input value={form.block} onChange={handleChange("block")} />
          </Field>
          <Field label="Building">
            <Input value={form.building} onChange={handleChange("building")} />
          </Field>
          <Field label="Room">
            <Input value={form.room} onChange={handleChange("room")} />
          </Field>
        </div>

        <Field label="Photo" hint="Optional — JPG, PNG or WebP, up to 5MB">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files[0])}
            className="block w-full text-sm text-ink-faint file:mr-3 file:rounded-sm file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-sm file:text-paper"
          />
        </Field>

        {error && <p className="text-sm text-rust">{error}</p>}

        <Button type="submit" variant="accent" disabled={submitting}>
          {submitting ? "Submitting…" : "Submit issue"}
        </Button>
      </form>
    </div>
  );
}
