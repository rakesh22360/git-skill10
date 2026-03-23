import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";

const initialStudents = [
  { id: 101, name: "Aarav Sharma", course: "Computer Science" },
  { id: 102, name: "Ishita Reddy", course: "Electronics" },
  { id: 103, name: "Rohan Mehta", course: "Mechanical" },
  { id: 104, name: "Nitya Gupta", course: "Civil" },
  { id: 105, name: "Dev Kumar", course: "Data Science" }
];

const emptyStudent = { id: "", name: "", course: "" };

export default function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState(emptyStudent);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleAddStudent = () => {
    const idValue = Number(newStudent.id);
    const nameValue = newStudent.name.trim();
    const courseValue = newStudent.course.trim();

    if (!newStudent.id || !nameValue || !courseValue) {
      setError("Please fill id, name, and course.");
      return;
    }

    if (!Number.isInteger(idValue) || idValue <= 0) {
      setError("ID must be a positive number.");
      return;
    }

    if (students.some((student) => student.id === idValue)) {
      setError("Student ID already exists.");
      return;
    }

    setStudents((prevStudents) => [
      ...prevStudents,
      { id: idValue, name: nameValue, course: courseValue }
    ]);
    setNewStudent(emptyStudent);
  };

  const handleDelete = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  return (
    <Paper className="student-paper" elevation={0}>
      <Stack spacing={3}>
        <Box className="title-band">
          <SchoolRoundedIcon fontSize="large" />
          <Box>
            <Typography variant="h4" fontWeight={700}>
              StudentManager
            </Typography>
            <Typography color="text.secondary">
              Add, list, and delete student records instantly with React Hooks.
            </Typography>
          </Box>
          <Chip
            label={`${students.length} students`}
            color="secondary"
            sx={{ fontWeight: 700 }}
          />
        </Box>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="ID"
              name="id"
              value={newStudent.id}
              onChange={handleChange}
              placeholder="Enter ID"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={newStudent.name}
              onChange={handleChange}
              placeholder="Enter name"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              label="Course"
              name="course"
              value={newStudent.course}
              onChange={handleChange}
              placeholder="Enter course"
            />
          </Grid>
        </Grid>

        <Box>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<PersonAddAltRoundedIcon />}
            onClick={handleAddStudent}
          >
            Add Student
          </Button>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        {students.length === 0 ? (
          <Paper className="empty-state" variant="outlined">
            <Typography variant="h6">No students available</Typography>
          </Paper>
        ) : (
          <TableContainer component={Paper} variant="outlined" className="table-shell">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => (
                  <TableRow
                    key={student.id}
                    className="student-row"
                    sx={{ animationDelay: `${student.id % 5 * 45}ms` }}
                  >
                    <TableCell>{student.id}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.course}</TableCell>
                    <TableCell align="right">
                      <Button
                        color="error"
                        variant="outlined"
                        startIcon={<DeleteOutlineRoundedIcon />}
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Stack>
    </Paper>
  );
}
