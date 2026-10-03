import React, { useEffect, useState } from "react";
import { departmentService } from "../../services";
import { Field, Input } from "../../components/ui/Field";
import Button from "../../components/ui/Button";

export default function ManageDepartments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [error, setError] = useState("");

  const load = () => departmentService.list().then((res) => setDepartments(res.data.data));

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await departmentService.create(form);
      setForm({ name: "", description: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create department.");
    }
  };

  const handleDelete = async (id) => {
    await departmentService.remove(id);
    load();
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <p className="mb-4 font-display text-2xl text-ink">Departments</p>
        <div className="border border-ink/10">
          {departments.map((d) => (
            <div
              key={d._id}
              className="flex items-center justify-between border-b border-ink/10 px-4 py-3 last:border-b-0"
            >
              <div>
                <p className="text-sm font-medium text-ink">{d.name}</p>
                <p className="text-xs text-ink-faint">{d.description}</p>
              </div>
              <Button variant="danger" onClick={() => handleDelete(d._id)}>
                Delete
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-4 font-display text-lg text-ink">Add a department</p>
        <form onSubmit={handleCreate} className="space-y-4 border border-ink/10 bg-white/50 p-4">
          <Field label="Name">
            <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Description">
            <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          {error && <p className="text-sm text-rust">{error}</p>}
          <Button type="submit" variant="accent">
            Add department
          </Button>
        </form>
      </div>
    </div>
  );
}