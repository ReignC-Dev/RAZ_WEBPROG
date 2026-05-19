import React, { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import UsersTable from "../../components/UsersTable";
import CreateUserModal from "../../components/CreateUserModal";

const sampleUsers = [
  { id: 1, firstName: "Alice", lastName: "Reyes", username: "alice.reyes", email: "alice@example.com", role: "Admin", gender: "Female", active: true },
  { id: 2, firstName: "Mark", lastName: "Santos", username: "msantos", email: "mark@example.com", role: "Editor", gender: "Male", active: true },
  { id: 3, firstName: "Grace", lastName: "Dela", username: "gdel", email: "grace@example.com", role: "Viewer", gender: "Female", active: false },
];

const roles = ["All", "Admin", "Editor", "Viewer"];
const genders = ["All", "Male", "Female", "Other"];
const statuses = ["All", "Active", "Inactive"];

const UsersPage = () => {
  const [users, setUsers] = useState(sampleUsers);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All");
  const [gender, setGender] = useState("All");
  const [status, setStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (q) {
        const match = [u.firstName, u.lastName, u.email, u.username].join(" ").toLowerCase();
        if (!match.includes(q)) return false;
      }
      if (role !== "All" && u.role !== role) return false;
      if (gender !== "All" && u.gender !== gender) return false;
      if (status !== "All") {
        if (status === "Active" && !u.active) return false;
        if (status === "Inactive" && u.active) return false;
      }
      return true;
    });
  }, [users, query, role, gender, status]);

  const handleCreate = (data) => {
    const id = Math.max(0, ...users.map(u=>u.id)) + 1;
    setUsers((s) => [...s, { id, ...data }]);
    setModalOpen(false);
  };

  const handleEdit = (u) => {
    // simple in-place edit via modal (not implemented fully)
    setModalOpen(true);
  };

  const handleDelete = (u) => {
    setUsers((s) => s.filter((x) => x.id !== u.id));
  };

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
          <TextField
            placeholder="Search by name, username, email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            fullWidth
            size="small"
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ width: { xs: "100%", sm: "auto" } }}>
            <TextField select label="Role" value={role} onChange={(e) => setRole(e.target.value)} size="small" sx={{ minWidth: 140 }}>
              {roles.map((r) => (
                <MenuItem key={r} value={r}>{r}</MenuItem>
              ))}
            </TextField>
            <TextField select label="Gender" value={gender} onChange={(e) => setGender(e.target.value)} size="small" sx={{ minWidth: 130 }}>
              {genders.map((g) => (
                <MenuItem key={g} value={g}>{g}</MenuItem>
              ))}
            </TextField>
            <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} size="small" sx={{ minWidth: 130 }}>
              {statuses.map((s) => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </TextField>
          </Stack>
          <Button variant="contained" onClick={() => setModalOpen(true)} sx={{ whiteSpace: "nowrap" }}>
            Add User
          </Button>
        </Stack>
      </Paper>

      <UsersTable users={filtered} onEdit={handleEdit} onDelete={handleDelete} />

      <CreateUserModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </Box>
  );
};

export default UsersPage;
