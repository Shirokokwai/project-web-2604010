// Bagian A: Tes Koneksi Pertama
console.log("JavaScript Pertemuan 6 aktif");

// Bagian C: Variable Menyimpan Keadaan Program (State)
const eventName = "TechStarter Day";
const maxSeats = 40;
let registered = 27;

console.log(eventName);
console.log(maxSeats);
console.log(registered);

// Bagian D: Hitung sisa kursi awal
const remaining = maxSeats - registered;
console.log(`Sisa kursi: ${remaining}`);

// Bagian E: Function Memisahkan Logika (checkSeats)
function checkSeats(requested) {
    const remaining = maxSeats - registered;

    if (!Number.isInteger(requested) || requested <= 0) {
        return "Masukkan jumlah kursi berupa bilangan bulat lebih dari 0.";
    }

    if (requested <= remaining) {
        return `Tersedia. Sisa saat ini ${remaining} kursi.`;
    }

    return `Tidak cukup. Hanya tersisa ${remaining} kursi.`;
}

// Bagian G: Function untuk simulasi pendaftaran (mengubah state `let registered`)
function registerSeats(requested) {
    const remaining = maxSeats - registered;

    if (!Number.isInteger(requested) || requested <= 0) {
        return "Input tidak valid.";
    }

    if (requested > remaining) {
        return `Gagal. Hanya tersisa ${remaining} kursi.`;
    }

    registered = registered + requested;
    return `Berhasil. Total terdaftar sekarang ${registered}.`;
}

// Bagian F: Event Listener (Menghubungkan tombol dengan JavaScript)
const checkSeatBtn = document.querySelector("#checkSeatBtn");

checkSeatBtn.addEventListener("click", function () {
    const requested = Number(prompt("Berapa kursi yang ingin dicek?"));
    const result = checkSeats(requested);
    console.log(result);
    alert(result);
});