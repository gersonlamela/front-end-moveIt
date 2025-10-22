# MoveIt — Frontend Authentication System

![App Screenshot](./screenshots/Login.jpg)

## 📋 Overview

**MoveIt Frontend** is a modern authentication system built with **Angular**, **TypeScript**, and **SCSS**.  
It provides a clean and responsive interface for user login, registration, and session management, integrating seamlessly with the MoveIt Authentication API.

This project was designed to demonstrate modular architecture, reusable UI components, and secure session handling using JWT tokens.

---

## 🧠 Features

- 🔐 Secure authentication with JWT
- 🧾 Login & Sign-Up forms with validation
- 🚫 AuthGuard to protect private routes
- 💾 Session management using `sessionStorage`
- 💡 Fully responsive layout (desktop & mobile)
- 🎨 Clean UI built with SCSS and custom variables

---

## 🛠️ Technologies

| Category  | Stack                                       |
| --------- | ------------------------------------------- |
| Framework | Angular 18+                                 |
| Language  | TypeScript                                  |
| Styling   | SCSS (with variables and responsive mixins) |
| Routing   | Angular Router                              |
| Auth      | JWT-based API integration                   |
| State     | Session Storage                             |

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/gersonlamela/front-end-moveIt.git
cd front-end-moveIt
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Then open [http://localhost:4200](http://localhost:4200) in your browser.

---

## 🔄 Folder Structure

```
src/
 ├── app/
 │   ├── pages/
 │   │   ├── login/
 │   │   ├── signup/
 │   │   └── user/
 │   ├── services/
 │   │   └── auth-guard.ts
 │   ├── components/
 │   └── app.routes.ts
 ├── styles/
 │   └── variables.scss
 ├── assets/
 └── main.ts
```

---

## 🔒 Authentication Flow

1. **User logs in** using email and password.
2. **API returns a JWT token**, which is stored in `sessionStorage`.
3. **AuthGuard** validates token before granting access to protected routes.
4. If the token is invalid or missing, the user is redirected to `/login`.

---

## 🧩 Responsive Design

- The layout automatically adapts for mobile devices.
- On screens smaller than 950px, only the login/register form is displayed for a clean mobile experience.

---

## 📸 Screenshots

Add your screenshots here (recommended: login page, signup, authenticated user view).

```markdown
![Login Page](./screenshots/Login.jpg)
![Signup View](./screenshots/Signup.jpg)
```

---

## 🧑‍💻 Author

**Gerson Lamela**  
Full-Stack Developer | [LinkedIn](https://linkedin.com/in/gersonlamela)  
FrontEnd: [MoveIt Frontend](https://github.com/gersonlamela/front-end-moveIt)
Backend: [MoveIt Backend](https://github.com/gersonlamela/Back-end-moveIt)

---

## 🪪 License

This project is licensed under the **MIT License** — feel free to use and adapt it.
