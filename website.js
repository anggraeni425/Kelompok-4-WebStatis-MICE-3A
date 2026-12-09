/* =====================================
   ACCESS+ JAVASCRIPT
   Inclusive Event Planner
===================================== */


/* =====================================
   1. ACCESSIBILITY MATCHER
===================================== */

const matcherForm = document.querySelector(".matcher-box");
const lokasiInput = document.querySelector("#lokasi");
const fasilitasCheckbox = document.querySelectorAll(
    'input[name="fasilitas"]'
);

const venueCards = document.querySelectorAll(".venue-card");
const matcherButton = document.querySelector(".matcher-button");


if (matcherForm && venueCards.length > 0) {

    // Kata kunci fasilitas berdasarkan informasi katalog
    const fasilitasMapping = {
        "kursi-roda": ["ramp", "ground-level"],
        "lift": ["lift"],
        "pendampingan": ["staf terlatih", "pendampingan"],
        "prioritas": ["prioritas"],
        "toilet": ["toilet"],
        "rendah-bising": ["rendah kebisingan", "area rendah bising"]
    };


    // Membuat area informasi hasil pencarian
    const hasilPencarian = document.createElement("p");

    hasilPencarian.className = "search-result";
    hasilPencarian.style.marginTop = "20px";
    hasilPencarian.style.fontSize = "13px";
    hasilPencarian.style.fontWeight = "600";

    matcherForm.appendChild(hasilPencarian);


    // Fungsi pencarian venue
    function cariVenue(event) {

        event.preventDefault();

        const kataKunci = lokasiInput.value
            .toLowerCase()
            .trim();

        const fasilitasDipilih = Array.from(fasilitasCheckbox)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        let jumlahHasil = 0;


        venueCards.forEach(card => {

            const informasiVenue = card.innerText.toLowerCase();

            // Mencocokkan nama atau lokasi venue
            const cocokLokasi = informasiVenue.includes(kataKunci);

            // Mencocokkan fasilitas yang dipilih
            const cocokFasilitas = fasilitasDipilih.every(fasilitas => {

                const kataKunciFasilitas =
                    fasilitasMapping[fasilitas] || [];

                return kataKunciFasilitas.some(kata =>
                    informasiVenue.includes(kata)
                );

            });


            // Menampilkan venue yang sesuai
            const tampilkan =
                cocokLokasi && cocokFasilitas;

            card.style.display = tampilkan ? "flex" : "none";

            if (tampilkan) {
                jumlahHasil++;
            }

        });


        // Menampilkan informasi hasil pencarian
        if (jumlahHasil > 0) {

            hasilPencarian.style.color = "#174a30";

            hasilPencarian.textContent =
                "Ditemukan " + jumlahHasil +
                " venue yang sesuai dengan kebutuhanmu.";

        } else {

            hasilPencarian.style.color = "#c0392b";

            hasilPencarian.textContent =
                "Maaf, venue yang sesuai belum ditemukan. Coba ubah lokasi atau fasilitas yang dipilih.";

        }


        // Menuju bagian katalog
        document.querySelector("#katalog").scrollIntoView({
            behavior: "smooth"
        });

    }


    // Menjalankan pencarian saat tombol diklik
    if (matcherButton) {
        matcherButton.addEventListener("click", cariVenue);
    }

}


/* =====================================
   2. KONTAK DAN MASUKAN
===================================== */

const contactForm = document.querySelector(".contact-form");


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document.querySelector("#nama").value.trim();
        const email = document.querySelector("#email").value.trim();
        const pesan = document.querySelector("#pesan").value.trim();


        // Validasi input kosong
        if (nama === "" || email === "" || pesan === "") {

            alert("Mohon lengkapi semua data sebelum mengirim pesan.");

            return;

        }


        // Validasi format email
        const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!polaEmail.test(email)) {

            alert("Mohon masukkan alamat email yang valid.");

            return;

        }


        // Notifikasi berhasil
        alert(
            "Terima kasih, " + nama + "!\n\n" +
            "Pesan dan masukanmu berhasil divalidasi."
        );


        // Mengosongkan form
        contactForm.reset();

    });

}


/* =====================================
   3. NAVIGASI SMOOTH SCROLL
===================================== */

const navigasi = document.querySelectorAll(
    'a[href^="#"]:not(.matcher-button)'
);

navigasi.forEach(link => {

    link.addEventListener("click", function(event) {

        const tujuan = this.getAttribute("href");

        const bagian = document.querySelector(tujuan);

        if (bagian) {

            event.preventDefault();

            bagian.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});