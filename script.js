function getPilihanComputer() {// function computer memilih
    const comp = Math.random(); // menghasilkan angka acak

    if (comp < 0.34) return 'gajah'; // jika kurang dari 0.34, pilih gajah
    if (comp >= 0.34 && comp < 0.67) return 'orang'; // jika antara 0.34 dan 0.67, pilih orang
    return 'semut'; // jika lebih dari 0.67, pilih semut
}

function getHasil(comp, player) { // function untuk menentukan hasil
    if (player == comp) return 'SERI!'; // jika pemain dan komputer sama
    if (player == 'gajah') return (comp == 'orang') ? 'MENANG!' : 'KALAH!'; // jika pemain gajah
    if (player == 'orang') return (comp == 'gajah') ? 'KALAH!' : 'MENANG!'; // jika pemain orang
    if (player == 'semut') return (comp == 'orang') ? 'KALAH!' : 'MENANG!'; // jika pemain semut
}

function putar(){
    const imgComputer = document.querySelector('.img-computer'); // mengambil elemen gambar komputer
    const gambar = ['gajah', 'semut', 'orang']; // array gambar
    let i = 0; // inisialisasi indeks
    const waktuMulai = new Date().getTime(); // waktu mulai
    setInterval(function(){ 
        if(new Date().getTime() - waktuMulai > 100){ // jika sudah 100ms
            clearInterval();
            return;
        }
        imgComputer.setAttribute('src', 'img/' + gambar[i++] + '.png'); // mengubah gambar komputer
        if(i == gambar.length) i = 0; // reset indeks
    }, 100);

    setInterval(function(){
        imgComputer.setAttribute('src', 'img/' + gambar[i++] + '.png');
        if(i == gambar.length) i = 0;
    }, 1000);
}

const options = document.querySelectorAll('li img'); // mengambil semua elemen gambar dalam daftar
options.forEach(function(option) { 
    option.addEventListener('click', function(){
        const pilihanComputer = getPilihanComputer(); // mengambil pilihan komputer
        const pilihanPlayer = option.className; // mengambil pilihan player
        const results = getHasil(pilihanComputer, pilihanPlayer); // menentukan hasil

        putar(); // memutar gambar

        setTimeout(function(){
            const imgComputer = document.querySelector('.img-computer'); // mengambil elemen gambar komputer
            imgComputer.setAttribute('src', 'img/' + pilihanComputer + '.png'); // mengubah gambar komputer

            const info = document.querySelector('.info'); // mengambil elemen info
            info.innerHTML = results; // menampilkan hasil
        }, 1000);
    });
});
