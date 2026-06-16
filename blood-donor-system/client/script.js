const API = "http://localhost:5000";

document.getElementById("donorForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const donor = {
    name: document.getElementById("name").value,
    blood: document.getElementById("blood").value,
    city: document.getElementById("city").value,
    phone: document.getElementById("phone").value
  };

  await fetch(API + "/add", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(donor)
  });

  alert("✅ Donor Registered Successfully!");
});

async function searchDonor() {
  const blood = document.getElementById("blood").value;
  const city = document.getElementById("city").value;

  const res = await fetch(`${API}/search?blood=${blood}&city=${city}`);
  const data = await res.json();

  const list = document.getElementById("results");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = "<li>No donors found 😢</li>";
    return;
  }

  data.forEach(d => {
    list.innerHTML += `<li>${d.name} - ${d.phone}</li>`;
  });
}
