import React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import UsersTable from "../../components/UsersTable";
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
  const avgAge = (users.reduce((sum, u) => sum + u.age, 0) / users.length).toFixed(1);

  const handlePrint = () => window.print();

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3, backgroundColor: "#0E4C92", color: "#fff" }}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", alignItems: "center", gap: 2 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Reports Summary
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.85, mt: 0.5 }}>
              Overview of user metrics and report data.
            </Typography>
          </Box>

          <Button variant="contained" sx={{ backgroundColor: "#fff", color: "#0E4C92", textTransform: "none", fontWeight: 700 }} onClick={handlePrint}>
            Print / Save as PDF
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, minHeight: 110 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Total Users
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {totalUsers}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, minHeight: 110 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Average Age
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {avgAge}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, minHeight: 110 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Articles Published
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              12
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, minHeight: 110 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Active Users
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              4
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, height: 360, borderRadius: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Monthly Report Output
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="series1" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="series2" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: 360, borderRadius: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Report Category Share
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={100} label>
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 2, borderRadius: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Users Overview
        </Typography>
        <UsersTable users={users} onEdit={() => {}} onDelete={() => {}} />
      </Paper>
    </Box>
  );
};

export default ReportsPage;
