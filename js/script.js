// Welcome hanya jalan kalau ada elementnya
let welcomeText = document.getElementById("welcome-text");

if (welcomeText) {
    let userName = prompt("Masukkan nama kamu:");
    if (userName) {
        welcomeText.innerHTML = "Hi " + userName + ", Welcome To My Website";
    }
}

// Form hanya jalan kalau ada formnya
let form = document.getElementById("messageForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let nama = document.getElementById("nama").value;
        let tanggal = document.getElementById("tanggal").value;
        let pesan = document.getElementById("pesan").value;
        let gender = document.querySelector('input[name="gender"]:checked');

        if (!nama || !tanggal || !pesan || !gender) {
            alert("Semua field harus diisi!");
            return;
        }

        document.getElementById("result").innerHTML = `
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Tanggal:</strong> ${tanggal}</p>
            <p><strong>Gender:</strong> ${gender.value}</p>
            <p><strong>Pesan:</strong> ${pesan}</p>
        `;
    });
}