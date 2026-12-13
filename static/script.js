const btn = document.getElementById("connectBtn");
const tokenInput = document.getElementById("token");
const status = document.getElementById("status");
const spinner = btn.querySelector(".spinner");
const btnText = btn.querySelector(".btn-text");

btn.addEventListener("click", async () => {
  const token = tokenInput.value.trim();

  if (!token) {
    status.className = "status err";
    status.textContent = "Entre un token !";
    return;
  }

  btn.disabled = true;
  spinner.classList.remove("hidden");
  btnText.textContent = "Connexion...";
  status.textContent = "";

  try {
    const res = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });

    const data = await res.json();

    if (data.valid) {
      status.className = "status ok";
      status.textContent = `✅ Connecté en tant que ${data.username} — ${data.nitro}`;
    } else {
      status.className = "status err";
      status.textContent = "❌ Token invalide";
    }
  } catch (e) {
    status.className = "status err";
    status.textContent = "Erreur réseau";
  } finally {
    btn.disabled = false;
    spinner.classList.add("hidden");
    btnText.textContent = "Se connecter";
  }
});