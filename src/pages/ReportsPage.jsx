import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import UsersTable from "../components/UsersTable";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const users = [
  { id: 1, firstName: "Alice", lastName: "Reyes", age: 34, username: "alice.reyes", email: "alice@example.com" },
  { id: 2, firstName: "Mark", lastName: "Santos", age: 27, username: "msantos", email: "mark@example.com" },
  { id: 3, firstName: "Grace", lastName: "Dela", age: 46, username: "gdel", email: "grace@example.com" },
  { id: 4, firstName: "Jon", lastName: "Snow", age: 14, username: "jonsnow", email: "jon@example.com" },
  { id: 5, firstName: "Daenerys", lastName: "Targaryen", age: 31, username: "dany", email: "dany@example.com" },
];

const barData = [
  { name: "Q1", series1: 20, series2: 30 },
  { name: "Q2", series1: 25, series2: 22 },
  { name: "Q3", series1: 15, series2: 28 },
  { name: "Q4", series1: 30, series2: 35 },
];

const pieData = [
  { name: "Category A", value: 30 },
  { name: "Category B", value: 20 },
  { name: "Category C", value: 50 },
];

const COLORS = ["#0088FE", "#FFBB28", "#FF8042"];

const ReportsPage = () => {
  const totalUsers = users.length;
  const avgAge = (users.reduce((s, u) => s + u.age, 0) / users.length).toFixed(1);

  const handlePrint = () => window.print();

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2">Total Users</Typography>
            <Typography variant="h6">{totalUsers}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle2">Average Age</Typography>
            <Typography variant="h6">{avgAge}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={12} md={6} sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
          <Button variant="contained" onClick={handlePrint}>Print / Save as PDF</Button>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, height: 320 }}>
            <Typography variant="subtitle1">Monthly Report Output</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="series1" fill="#8884d8" />
                <Bar dataKey="series2" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: 320 }}>
            <Typography variant="subtitle1">Report Category Share</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie dataKey="value" data={pieData} cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Users Overview
        </Typography>
        <UsersTable users={users} onEdit={() => {}} onDelete={() => {}} />
      </Paper>
    </Box>
  );
};

export default ReportsPage;
