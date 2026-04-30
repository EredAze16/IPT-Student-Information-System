import { useState, useEffect } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Container,
  Paper,
  Typography,
  Box,
  Stack
} from "@mui/material";

function Users() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch users from MongoDB
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:1337/users-db");
      setUsers(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- HANDLE SUBMIT (ADD / UPDATE) ---
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    // Validation
    if (!name || !email) return alert("Name and Email are required");
    if (!editId && !password) return alert("Password is required for new users");

    try {
      if (editId) {
        // UPDATE Logic (JSON or MongoDB depending on your backend preference)
        // Since your backend update route uses /edit-user/:id, we call that:
        await axios.put(`http://localhost:1337/edit-user/${editId}`, { 
          name, 
          email 
        });
        alert("User updated successfully!");
      } else {
        // ADD Logic (MongoDB)
        await axios.post("http://localhost:1337/add-user-db", {
          name,
          email,
          password
        });
        alert("User added to MongoDB successfully!");
      }

      // Reset form and refresh list
      handleCancel();
      fetchUsers();
    } catch (err) {
      console.error("Submit Error:", err);
      alert(`Error: ${err.response?.data || "Operation failed"}`);
    }
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    // MongoDB uses _id, logic handles both systems
    setEditId(user._id || user.id);
  };

  const handleDelete = async (id) => {
    try {
      if (!window.confirm("Are you sure you want to delete this user?")) return;
      await axios.delete(`http://localhost:1337/delete-user/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete user");
    }
  };

  const handleCancel = () => {
    setName("");
    setEmail("");
    setPassword("");
    setEditId(null);
  };

  return (
    <Container maxWidth="md" style={{ marginTop: "2rem" }}>
      <Paper style={{ padding: "2rem" }} elevation={3}>
        <Typography variant="h4" gutterBottom color="primary">
          User Management
        </Typography>
        
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField 
              label="Full Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              fullWidth 
              required
            />
            <TextField 
              label="Email Address" 
              type="email"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              fullWidth 
              required
            />
            
            {/* Show password field only when NOT editing */}
            {!editId && (
              <TextField 
                label="Password" 
                type="password"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                fullWidth 
                required
              />
            )}

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button 
                type="submit" 
                variant="contained" 
                color={editId ? "secondary" : "primary"}
                size="large"
              >
                {editId ? "Update User" : "Add User"}
              </Button>
              
              {editId && (
                <Button variant="outlined" onClick={handleCancel} size="large">
                  Cancel
                </Button>
              )}
            </Box>
          </Stack>
        </form>

        <Table style={{ marginTop: "3rem" }}>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">No records found</TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user._id || user.id}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell align="right">
                    <Button 
                      variant="text" 
                      onClick={() => handleEdit(user)} 
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="text" 
                      color="error" 
                      onClick={() => handleDelete(user._id || user.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

export default Users;