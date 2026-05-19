import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";

const roles = ["Admin", "Editor", "Viewer"];
const genders = ["Male", "Female", "Other"];

const initialState = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  password: "",
  contact: "",
  age: "",
  role: "Viewer",
  gender: "Other",
  active: true,
};

const validate = (state) => {
  const errors = {};
  if ((state.password || "").length > 0 && state.password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (state.contact && !/^\d{11}$/.test(state.contact)) errors.contact = "Contact number must be 11 digits.";
  if (state.age && !/^\d+$/.test(state.age)) errors.age = "Age must be a number.";
  if (/\s/.test(state.username)) errors.username = "Username must not contain spaces.";
  if (!state.firstName) errors.firstName = "First name is required.";
  if (!state.email) errors.email = "Email is required.";
  return errors;
};

const CreateUserModal = ({ open, onClose, onCreate, initial = null }) => {
  const [state, setState] = useState(initial || initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (k) => (e) => {
    const val = k === "active" ? e.target.checked : e.target.value;
    setState((s) => ({ ...s, [k]: val }));
  };

  const handleSubmit = () => {
    const err = validate(state);
    setErrors(err);
    if (Object.keys(err).length === 0) {
      onCreate(state);
      setState(initialState);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initial ? "Edit User" : "Add User"}</DialogTitle>
      <DialogContent>
        <TextField fullWidth margin="normal" label="First name" value={state.firstName} onChange={handleChange("firstName")} helperText={errors.firstName} error={!!errors.firstName} />
        <TextField fullWidth margin="normal" label="Last name" value={state.lastName} onChange={handleChange("lastName")} />
        <TextField fullWidth margin="normal" label="Username" value={state.username} onChange={handleChange("username")} helperText={errors.username} error={!!errors.username} />
        <TextField fullWidth margin="normal" label="Email" value={state.email} onChange={handleChange("email")} helperText={errors.email} error={!!errors.email} />
        <TextField fullWidth margin="normal" label="Password" type="password" value={state.password} onChange={handleChange("password")} helperText={errors.password} error={!!errors.password} />
        <TextField fullWidth margin="normal" label="Contact" value={state.contact} onChange={handleChange("contact")} helperText={errors.contact} error={!!errors.contact} />
        <TextField fullWidth margin="normal" label="Age" value={state.age} onChange={handleChange("age")} helperText={errors.age} error={!!errors.age} />

        <TextField select margin="normal" label="Role" value={state.role} onChange={handleChange("role")} fullWidth>
          {roles.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
        </TextField>

        <TextField select margin="normal" label="Gender" value={state.gender} onChange={handleChange("gender")} fullWidth>
          {genders.map((g) => <MenuItem key={g} value={g}>{g}</MenuItem>)}
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>{initial ? "Save" : "Create"}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateUserModal;
