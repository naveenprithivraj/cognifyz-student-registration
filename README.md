# Student Registration System

A simple Student Registration System built using Node.js, Express.js, and EJS. This project demonstrates HTML form handling, server-side validation, and dynamic server-side rendering.

## Features

- Student registration form
- Express.js server and routing
- EJS server-side rendering
- Server-side input validation
- Email format validation
- Course selection validation
- Error messages displayed on the registration page
- Preserves user input after validation errors
- POST-Redirect-GET (PRG) pattern
- Responsive styling

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- EJS
- Git and GitHub

## Project Structure

```text
task-1/
├── public/
│   └── style.css
├── views/
│   ├── index.ejs
│   └── success.ejs
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/naveenprithivraj/cognifyz-student-registration.git
```

2. Navigate to the project directory:

```bash
cd cognifyz-student-registration
```

3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
npm start
```

For development mode:

```bash
npm run dev
```

5. Open your browser and visit:

```text
http://localhost:3000
```

## Learning Objectives

This project was developed as part of the Cognifyz Technologies Full Stack Development Internship.

The primary learning objectives include understanding Express.js routing, handling HTTP POST requests, processing form data using middleware, implementing server-side validation, and rendering dynamic HTML pages using EJS.

## Author

Naveen Prithivraj J

GitHub: https://github.com/naveenprithivraj

## Current Limitations

- Student registration data is stored temporarily in server-side memory.
- Only the latest registration is retained.
- Registration data is lost when the server restarts.
- Database integration is not included in this version.

## Future Improvements

- Integrate MongoDB or MySQL for persistent data storage.
- Support multiple student registrations.
- Implement student record management (CRUD operations).