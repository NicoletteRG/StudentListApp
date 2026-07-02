# StudentListApp

Week 8 Activity — a Node.js / Express / EJS app that displays students from a MySQL
database and lets you add new students.

## 1. Set up the database

1. Open MySQL Workbench and connect to your local server.
2. Go to **File > Open SQL Script...** and open `sql/c237_studentlistapp.sql`
   (included in this project).
3. Run the whole script (lightning bolt icon). This creates the
   `c237_studentlistapp` database, the `student` table, and 3 sample rows.

## 2. Configure the app

Open `app.js` and update the MySQL connection details to match your setup:

```js
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // <-- your MySQL username
  password: '',        // <-- your MySQL password
  database: 'c237_studentlistapp'
});
```

## 3. Install dependencies

In the project folder, run:

```
npm install
```

This installs `express`, `ejs`, and `mysql2` (already listed in `package.json`).

If you don't have nodemon installed globally yet:

```
npm install -g nodemon
```

## 4. Run the app

```
npx nodemon app.js
```

Then open **http://localhost:3000** in your browser.

## Project structure

```
StudentListApp/
├── app.js
├── package.json
├── sql/
│   └── c237_studentlistapp.sql
└── views/
    ├── index.ejs        (list all students)
    ├── addStudent.ejs   (form to add a new student)
    └── student.ejs      (view a single student's details)
```

## Routes

| Method | Route             | Description                          |
|--------|-------------------|---------------------------------------|
| GET    | `/`               | List all students                    |
| GET    | `/addStudent`     | Show the "add new student" form      |
| POST   | `/addStudent`     | Insert the submitted student, then redirect to `/` |
| GET    | `/student/:id`    | Show one student's details (click a name in the table) |
