import React, { useEffect, useState } from "react";
import { userService, departmentService } from "../../services";
import { Field, Input, Select } from "../../components/ui/Field";
import Button from "../../components/ui/Button";

const emptyForm = { name: "", email: "", password: "", role: "STAFF", department: "" };

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roleFilter, setRoleFilter] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  const load = () => {
    userService.list(roleFilter ? { role: roleFilter } : {}).then((res) => setUsers(res.data.data));
  };

  useEffect(() => {
    load();
  }, [roleFilter]);
  useEffect(() => {
    departmentService.list().then((res) => setDepartments(res.data.data));
  }, []);

  const updateRole = async (id, role) => {
    await userService.update(id, { role });
    load();
  };

  const updateDepartment = async (id, department) => {
    await userService.update(id, { department: department || null });
    load();
  };

  const deactivate = async (id) => {
    await userService.remove(id);
    load();
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      await userService.create({
        ...form,
        department: form.role === "STAFF" ? form.department : undefined,
      });
      setForm(emptyForm);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create the account.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-display text-2xl text-ink">Users</p>
          <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="max-w-[160px]">
            <option value="">All roles</option>
            <option value="STUDENT">Student</option>
            <option value="STAFF">Staff</option>
            <option value="ADMIN">Admin</option>
          </Select>
        </div>

        <div className="border border-ink/10">
          <table className="w-full text-sm">
            <thead className="border-b border-ink/10 bg-white/50 text-left text-xs text-ink-faint">
              <tr>
                <th className="px-4 py-2 font-medium">Name</th>
                <th className="px-4 py-2 font-medium">Email</th>
                <th className="px-4 py-2 font-medium">Role</th>
                <th className="px-4 py-2 font-medium">Department</th>
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-ink/10 last:border-b-0">
                  <td className="px-4 py-2 text-ink">{u.name}</td>
                  <td className="px-4 py-2 text-ink-faint">{u.email}</td>
                  <td className="px-4 py-2">
                    <Select value={u.role} onChange={(e) => updateRole(u._id, e.target.value)}>
                      <option value="STUDENT">Student</option>
                      <option value="STAFF">Staff</option>
                      <option value="ADMIN">Admin</option>
                    </Select>
                  </td>
                  <td className="px-4 py-2">
                    <Select
                      value={u.department?._id || ""}
                      onChange={(e) => updateDepartment(u._id, e.target.value)}
                      disabled={u.role !== "STAFF"}
                    >
                      <option value="">—</option>
                      {departments.map((d) => (
                        <option key={d._id} value={d._id}>
                          {d.name}
                        </option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-4 py-2 text-ink-faint">{u.isActive ? "Active" : "Deactivated"}</td>
                  <td className="px-4 py-2">
                    {u.isActive && (
                      <Button variant="danger" onClick={() => deactivate(u._id)}>
                        Deactivate
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <p className="mb-4 font-display text-lg text-ink">Add a staff or admin account</p>
        <form onSubmit={handleCreate} className="space-y-4 border border-ink/10 bg-white/50 p-4">
          <Field label="Full name">
            <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>
          <Field label="Temporary password">
            <Input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </Field>
          <Field label="Role">
            <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="STAFF">Staff</option>
              <option value="ADMIN">Admin</option>
            </Select>
          </Field>
          {form.role === "STAFF" && (
            <Field label="Department">
              <Select
                required
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              >
                <option value="">Select a department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.name}
                  </option>
                ))}
              </Select>
            </Field>
          )}

          {error && <p className="text-sm text-rust">{error}</p>}

          <Button type="submit" variant="accent" disabled={creating}>
            {creating ? "Creating…" : "Create account"}
          </Button>
        </form>
      </div>
    </div>
  );
}