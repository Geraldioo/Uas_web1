function validasiLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Username dan Password wajib diisi!");
        return false;
    }

    document.getElementById("formTransaksi")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const jumlah = document.getElementById("jumlah").value;
    const kategori = document.getElementById("kategori").value;

    if (nama === "" || jumlah === "" || kategori === "") {
        alert("Semua field transaksi wajib diisi!");
        return;
    }

    alert("Transaksi berhasil disimpan!");
    this.reset();
});

    window.location.href = "home.html";
    return false;
}
