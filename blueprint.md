# Project Blueprint: Personal Portfolio Website

## Overview

This document outlines the structure, components, and styling for a personal portfolio website built with React for Aayush Patidar, a MERN Stack Developer. The portfolio is designed to be a modern, professional, and responsive single-page application that showcases his skills, projects, and contact information. The application features scroll-based animations and a functional contact form powered by Node.js, Express, and Nodemailer.

## Project Structure

```
/
|-- /src
|   |-- components
|   |   |-- About.jsx
|   |   |-- Animation.jsx
|   |   |-- Contact.jsx
|   |   |-- Header.jsx
|   |   |-- Hero.jsx
|   |   `-- Projects.jsx
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- .env
|-- blueprint.md
|-- package.json
`-- server.js
```

## Components & Files

### `App.jsx`

The main component that renders all other components. Each section is wrapped in the `Animation` component to enable scroll-based animations.

### `Header.jsx`

- A fixed navigation bar with the name "Aayush Patidar" and links to different sections of the page.
- Includes a responsive menu for mobile devices.
- Uses `react-icons` for the menu icon.
- Implements smooth scrolling using `react-scroll`.

### `Hero.jsx`

- The main landing section with the name "Aayush Patidar" and a brief introduction.
- Includes a typing animation to display "MERN Stack Developer" and other roles.
- A call-to-action button to view projects.

### `About.jsx`

- A section providing a more detailed description of Aayush's skills and experience.
- Includes a placeholder for a profile picture and a list of his skills (MongoDB, Express.js, React, Node.js, etc.).

### `Projects.jsx`

- A section to showcase Aayush's projects in a grid layout.
- Each project has an image, a title, a short description, and links to the live demo and the code.
- Includes his Chat App and Bug Tracker projects.

### `Contact.jsx`

- A section with a contact form and social media links.
- The contact form includes fields for name, email, and message.
- The form is connected to a backend service to send emails.
- It uses `axios` to send form data to the server and displays status messages (success/error) to the user.

### `Animation.jsx`

- A reusable component that uses `framer-motion` to apply fade-in-up animations to elements as they enter the viewport.

### `server.js`

- A Node.js/Express server that handles form submissions from the contact page.
- It uses `nodemailer` to send the form data to a pre-defined email address (`aayushpatidar047@gmail.com`).
- It uses `cors` to allow cross-origin requests from the React frontend.

### `.env`

- A file to store environment variables for the backend, specifically the email credentials for Nodemailer.
- `EMAIL_USER`: The Gmail address used to send emails.
- `EMAIL_PASS`: The Google App Password for the sending email account.

## Styling

- **`index.css`**: The main stylesheet for the application.
- **Theme**: A modern, dark theme with a purple accent color.
- **Layout**: A responsive layout that adapts to different screen sizes.
- **Typography**: Uses the 'Poppins' font from Google Fonts.
- **Icons**: Uses `react-icons` for all icons.
- **Animations**: Uses `framer-motion` for smooth, scroll-based animations.

## Current Plan

The current version of the application has been enhanced with scroll-based animations using `framer-motion` for a more dynamic and engaging user experience. A complete backend for the contact form has been implemented using Node.js, Express, and Nodemailer, allowing users to send messages directly to Aayush Patidar's email. The contact form on the frontend has been updated to communicate with this backend, providing users with feedback on the status of their message. The project now includes a `server.js` file for the backend logic and requires a `.env` file for email configuration. Scripts have been added to `package.json` to run both the frontend and backend servers concurrently.
