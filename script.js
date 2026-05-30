// 1. Kenalkan elemen HTML ke JavaScript menggunakan ID-nya
const tombol = document.getElementById('tombolMasuk');
const email = document.getElementById('inputEmail');
const password = document.getElementById('inputPassword');

// 2. Beri perintah: "Intip tombolnya, kalau diklik, jalankan fungsi ini!"
tombol.addEventListener('click', function() {
    
    // Ambil teks yang sedang diketik oleh user saat ini
    const dataEmail = email.value;
    const dataPassword = password.value;

    // 3. Logika Pengecekan (Validasi Sederhana)
    if (dataEmail === "" || dataPassword === "") {
        // Jika ada kotak yang masih kosong
        alert("Eror: Email dan Password tidak boleh kosong ya!");
    } else if (dataPassword.length < 8) {
        // Jika password kurang dari 8 karakter
        alert("Eror: Password terlalu pendek! Minimal harus 8 karakter.");
    } else {
        // Jika semua syarat terpenuhi (Sukses)
        alert("Selamat Datang di FutureBank!\nEmail Anda: " + dataEmail + "\nStatus: Login Sukses!");
    }
});

// 1. Kenalkan tombol dark mode ke JavaScript
const tombolGelap = document.getElementById('tombolGelap');

// 2. Beri perintah jika tombol tersebut diklik
tombolGelap.addEventListener('click', function() {
    
    // Perintah untuk "menyalakan/mematikan" kelas .mode-gelap di tag <body>
    document.body.classList.toggle('mode-gelap');
    
    // 3. Opsional: Mengubah tulisan tombol secara dinamis
    if (document.body.classList.contains('mode-gelap')) {
        tombolGelap.textContent = "☀️ Aktifkan Light Mode";
    } else {
        tombolGelap.textContent = "🌙 Aktifkan Dark Mode";
    }
});