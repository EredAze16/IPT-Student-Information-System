import React, { useState, useEffect } from "react";
import {
  TextField, Button, Table, TableBody, TableCell,
  TableHead, TableRow, Paper, MenuItem
} from "@mui/material";
import { styled } from "@mui/material/styles";
import axios from "axios";

const API_URL = "http://localhost:1337";

const PageWrapper = styled("div")({
  minHeight: "100vh", padding: "40px",
  background: "linear-gradient(135deg, #00ADB5, #112D4E)",
  display: "flex", justifyContent: "center",
});

const Card = styled(Paper)(({ theme }) => ({
  width: "100%", maxWidth: "1000px", padding: theme.spacing(3),
  borderRadius: "15px", background: "rgba(255,255,255,0.95)",
}));

const FormContainer = styled("div")(({ theme }) => ({
  display: "grid", gridTemplateColumns: "1fr 1fr",
  gap: theme.spacing(2), marginTop: theme.spacing(2),
}));

function Students() {
  const [id, setId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [photo, setPhoto] = useState(null);
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);

  const courses = ["IT", "CS", "LIS", "Math", "CE", "Archi", "EE", "ECE", "CPE"];
  const years = [1, 2, 3, 4, 5];

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API_URL}/students`);
      setStudents(res.data);
    } catch (err) {
      console.error("FETCH ERROR:", err);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const isDuplicateId = !editId && students.some((s) => s.id === id);

  // --- Real-time Input Validation ---

  const handleIdChange = (e) => {
    const value = e.target.value;
    // Only update state if the input is numeric
    if (/^\d*$/.test(value)) {
      setId(value);
    }
  };

  const handleNameChange = (setter) => (e) => {
    const value = e.target.value;
    // Only update state if input contains only letters or spaces
    if (/^[a-zA-Z\s]*$/.test(value)) {
      setter(value);
    }
  };

  const resetForm = () => {
    setId(""); setFirstName(""); setMiddleName(""); setLastName("");
    setCourse(""); setYear(""); setPhoto(null); setEditId(null);
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = "";
  };

  const handleAddStudent = async () => {
    // Note: middleName is excluded from this check to make it optional
    if (!id || !firstName || !lastName) return alert("Required fields missing (ID, First Name, and Last Name are required)");
    if (isDuplicateId) return alert("ID already exists");

    const formData = new FormData();
    formData.append("id", id);
    formData.append("firstName", firstName);
    formData.append("middleName", middleName || "");
    formData.append("lastName", lastName);
    formData.append("course", course || "");
    formData.append("year", year || "");
    if (photo) formData.append("photo", photo);

    try {
      await axios.post(`${API_URL}/add-student`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Added successfully!");
      resetForm(); fetchStudents();
    } catch (error) { alert("Failed to add student"); }
  };

  const handleEditStudent = (s) => {
    setEditId(s.id); setId(s.id); setFirstName(s.firstName);
    setMiddleName(s.middleName || ""); setLastName(s.lastName);
    setCourse(s.course); setYear(s.year);
  };

  const handleUpdateStudent = async () => {
    const formData = new FormData();
    formData.append("firstName", firstName);
    formData.append("middleName", middleName || "");
    formData.append("lastName", lastName);
    formData.append("course", course || "");
    formData.append("year", year || "");
    if (photo) formData.append("photo", photo);

    try {
      await axios.post(`${API_URL}/edit-student/${editId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Updated successfully!");
      resetForm(); fetchStudents();
    } catch (err) { alert("Update failed"); }
  };

  const handleDeleteStudent = async (studentId) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`${API_URL}/delete-student/${studentId}`);
      fetchStudents();
    } catch (err) { alert("Delete failed"); }
  };

  return (
    <PageWrapper>
      <Card elevation={5}>
        <h2 style={{ textAlign: "center" }}>Student Management System</h2>
        <Paper style={{ padding: 20, marginTop: 20, borderRadius: 15 }}>
          <h3>{editId ? `Edit Student (ID: ${editId})` : "Add Student"}</h3>
          <FormContainer>
            <TextField 
                label="ID " 
                value={id} 
                disabled={!!editId} 
                onChange={handleIdChange} 
                error={isDuplicateId} 
                helperText={isDuplicateId ? "ID already exists!" : ""} 
            />
            <TextField 
                label="First Name " 
                value={firstName} 
                onChange={handleNameChange(setFirstName)} 
            />
            <TextField 
                label="Middle Name (Optional)" 
                value={middleName} 
                onChange={handleNameChange(setMiddleName)} 
            />
            <TextField 
                label="Last Name " 
                value={lastName} 
                onChange={handleNameChange(setLastName)} 
            />
            <TextField select label="Course" value={course} onChange={(e) => setCourse(e.target.value)}>
              {courses.map((c) => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
            </TextField>
            <TextField select label="Year" value={year} onChange={(e) => setYear(e.target.value)}>
              {years.map((y) => (<MenuItem key={y} value={y}>{y}</MenuItem>))}
            </TextField>
          </FormContainer>
          <div style={{ marginTop: 15 }}>
            <label style={{ display: 'block', marginBottom: '10px' }}>Profile Photo:</label>
            <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} />
          </div>
          <div style={{ marginTop: 15, textAlign: "right" }}>
            {editId && <Button onClick={resetForm} style={{ marginRight: 10 }}>Cancel</Button>}
            <Button variant="contained" color={editId ? "primary" : "success"} onClick={editId ? handleUpdateStudent : handleAddStudent} disabled={isDuplicateId}>
              {editId ? "Update Student" : "Add Student"}
            </Button>
          </div>
        </Paper>

        <Paper style={{ padding: 20, marginTop: 20, borderRadius: 12, overflowX: "auto" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell><TableCell>First</TableCell><TableCell>Middle</TableCell>
                <TableCell>Last</TableCell><TableCell>Course</TableCell><TableCell>Year</TableCell>
                <TableCell>Photo</TableCell><TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.length === 0 ? (
                <TableRow><TableCell colSpan={8} align="center">No students found.</TableCell></TableRow>
              ) : (
                students.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell>{s.id}</TableCell>
                    <TableCell>{s.firstName}</TableCell>
                    <TableCell>{s.middleName || "-"}</TableCell>
                    <TableCell>{s.lastName}</TableCell>
                    <TableCell>{s.course}</TableCell>
                    <TableCell>{s.year}</TableCell>
                    <TableCell>
                      <img 
                        src={s.photo ? `${API_URL}/uploads/${s.photo}` : "https://via.placeholder.com/40"} 
                        alt="Student" 
                        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} 
                        onError={(e) => { e.target.src = "https://via.placeholder.com/40"; }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Button size="small" onClick={() => handleEditStudent(s)}>Edit</Button>
                      <Button size="small" color="error" onClick={() => handleDeleteStudent(s.id)}>Delete</Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Paper>
      </Card>
    </PageWrapper>
  );
}

export default Students;