function startApp() {
    // Memutar musik saat tombol diklik pertama kali
    var music = document.getElementById("bgMusic");
    music.play().catch(error => {
        console.log("Autoplay dicegah oleh browser, tapi sekarang sudah aktif!");
    });

    // Pindah ke bagian 2
    nextSection(2);
}

function nextSection(sectionNumber) {
    // Sembunyikan semua section
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.remove('active');
    });

    // Tampilkan section yang dituju
    document.getElementById('section' + sectionNumber).classList.add('active');
}