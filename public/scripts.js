// ==================== REGISTER ====================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        window.location.href = "/login.html";
      }
    } catch (err) {
      console.error(err);
      alert("Error during registration!");
    }
  });
}

// ==================== LOGIN ====================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        localStorage.setItem("userId", data.userId);
        window.location.href = "/trips.html";
      }
    } catch (err) {
      console.error(err);
      alert("Error during login!");
    }
  });
}

// ==================== LOAD TRIPS ====================
async function loadTrips() {
  const tripList = document.getElementById("tripList");
  if (!tripList) return;

  try {
    const res = await fetch("/api/trips");
    const trips = await res.json();

    tripList.innerHTML = "";
    trips.forEach((trip) => {
      const div = document.createElement("div");
      div.className = "trip";
      div.innerHTML = `
        <h3>${trip.title}</h3>
        <p>${trip.description}</p>
        <p><strong>Location:</strong> ${trip.location}</p>
        <p>⭐ ${trip.rating.toFixed(1)} / 5</p>
        <button onclick="enroll('${trip._id}')">Enroll</button>
        <button onclick="rate('${trip._id}')">Rate</button>
      `;
      tripList.appendChild(div);
    });
  } catch (err) {
    console.error(err);
  }
}

// ==================== ENROLL TRIP ====================
async function enroll(tripId) {
  const userId = localStorage.getItem("userId");
  if (!userId) return alert("Please login first!");

  try {
    const res = await fetch("/api/trips/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, tripId }),
    });

    const data = await res.json();
    alert(data.message);
  } catch (err) {
    console.error(err);
  }
}

// ==================== RATE TRIP ====================
async function rate(tripId) {
  const rating = prompt("Rate this trip (1–5):");
  if (!rating || isNaN(rating) || rating < 1 || rating > 5)
    return alert("Please enter a valid rating (1–5)!");

  try {
    const res = await fetch("/api/trips/rate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tripId, rating: Number(rating) }),
    });

    const data = await res.json();
    alert(data.message);
    loadTrips();
  } catch (err) {
    console.error(err);
  }
}

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.endsWith("trips.html")) {
    loadTrips();
  }
});
