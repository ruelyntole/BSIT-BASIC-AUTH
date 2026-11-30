// js/auth.js

const USERS = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "staff", password: "staff123", role: "staff" },
  { username: "user",  password: "user123",  role: "user"  }
];

// Where each role lands after login / when redirected away
const ROLE_DASHBOARDS = {
  admin: "admin-dashboard.html",
  staff: "staff-dashboard.html",
  user:  "user-dashboard.html"
};

function login(username, password) {
  const match = USERS.find(
    (u) => u.username === username && u.password === password
  );

  if (!match) {
    return null;
  }

  const session = { username: match.username, role: match.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && (session.role === "admin" || session.role === "staff" || session.role === "user")) {
      return session;
    }
  } catch {
    // If the saved text isn't valid JSON, treat it as signed out.
  }

  return null;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
    return null;
  }

  if (session.role !== role) {
    // Send them to their own dashboard instead of leaving them stuck
    window.location.href = ROLE_DASHBOARDS[session.role] || "../index.html";
    return null;
  }

  return session;
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}