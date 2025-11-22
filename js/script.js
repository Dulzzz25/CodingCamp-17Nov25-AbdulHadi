welcomeMessage();

function welcomeMessage() {
  let userName = prompt("Please enter your name :");
  if (userName === "" || userName === null) {
    userName = "Guest";
  }
  document.getElementById("welcome-speech").innerText =
    "Welcome, " + userName + "!";
  console.log("Welcome, " + userName + "!");
}

function kirimForm() {
  // ambil nilai
  let nama = document.getElementById("nama").value.trim();
  let email = document.getElementById("email").value.trim();
  let pesan = document.getElementById("pesan").value.trim();

  // area error
  let errNama = document.getElementById("errNama");
  let errEmail = document.getElementById("errEmail");
  let errPesan = document.getElementById("errPesan");

  // reset error
  errNama.textContent = "";
  errEmail.textContent = "";
  errPesan.textContent = "";

  let valid = true;

  // validasi nama
  if (nama === "") {
    errNama.textContent = "Nama tidak boleh kosong!";
    valid = false;
  }

  // validasi email
  let polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(email)) {
    errEmail.textContent = "Format email tidak valid!";
    valid = false;
  }
  if (pesan.length < 10) {
    errPesan.textContent = "Pesan minimal 10 karakter!";
    valid = false;
  }
  if (!valid) return false;

  // tampilkan hasil
  document.getElementById("hasil").style.display = "block";
  document.getElementById("hasil").innerHTML = `
        <h3>Pesan Berhasil Dikirim:</h3>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;

  return false;
}
