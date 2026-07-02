const express = require('express');
const mysql = require('mysql2');
const app = express();

// Create MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',            // change to your mysql username
  password: 'RP738964$',            // change to your mysql password
  database: 'c237_studentlistapp'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Set up view engine
app.set('view engine', 'ejs');

// Enable static files (css/js/images if you add a public folder)
app.use(express.static('public'));

// Middleware to parse form submissions (needed for addStudent POST)
app.use(express.urlencoded({ extended: true }));

// ROUTES

// Display all students
app.get('/', (req, res) => {
  connection.query('SELECT * FROM student', (error, results) => {
    if (error) throw error;
    res.render('index', { students: results });
  });
});

// Display the "add new student" form
app.get('/addStudent', (req, res) => {
  res.render('addStudent');
});

// Handle form submission -> insert new student into database
app.post('/addStudent', (req, res) => {
  const { name, dob, contact, image } = req.body;

  const newStudent = { name, dob, contact, image };

  connection.query('INSERT INTO student SET ?', newStudent, (error, results) => {
    if (error) throw error;
    res.redirect('/');
  });
});

// Display a single student's details (clicking on a student name)
app.get('/student/:id', (req, res) => {
  const studentId = req.params.id;

  connection.query(
    'SELECT * FROM student WHERE studentId = ?',
    [studentId],
    (error, results) => {
      if (error) throw error;
      res.render('student', { student: results[0] });
    }
  );
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
