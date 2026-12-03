
/* =================================
   PINK BLOOM WEDDING
   JAVASCRIPT
================================= */


/* =================================
   1. ELEMENT BUNGA
================================= */

const flowerContainer = document.getElementById("flowerContainer");


/* =================================
   2. DAFTAR BUNGA
================================= */

const flowerSymbols = ["🌸", "🌺", "🌷", "✿", "❀"];


/* =================================
   3. FUNGSI MEMBUAT BUNGA
================================= */

function createFlower() {
    const flower = document.createElement("span");

    flower.classList.add("flower");

    flower.textContent =
        flowerSymbols[Math.floor(Math.random() * flowerSymbols.length)];

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize =
        Math.random() * 10 + 12 + "px";

    flower.style.animationDuration =
        Math.random() * 5 + 9 + "s";

    flowerContainer.appendChild(flower);

    flower.addEventListener("animationend", function () {
        flower.remove();
    });
}


/* =================================
   4. JALANKAN ANIMASI BUNGA
================================= */

setInterval(createFlower, 400);

/* =================================
   5. BUKA UNDANGAN
================================= */

const cover = document.getElementById("cover");
const openInvitation = document.getElementById("openInvitation");
const mainInvitation = document.getElementById("mainInvitation");
const musicButton = document.getElementById("musicButton");

openInvitation.addEventListener("click", function () {
    cover.style.display = "none";
    mainInvitation.classList.remove("hidden");

    musicButton.classList.remove("hidden");
});

/* =================================
   6. WEDDING COUNTDOWN
================================= */

// TANGGAL PERNIKAHAN
const weddingDate = new Date("December 20, 2026 08:00:00").getTime();


// JALANKAN COUNTDOWN
const countdownTimer = setInterval(function () {

    const now = new Date().getTime();

    const distance = weddingDate - now;


    // HITUNG WAKTU
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );


    // TAMPILKAN ANGKA
    if (distance > 0) {

        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;

    } else {

        clearInterval(countdownTimer);

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdownMessage").textContent =
            "Hari bahagia telah tiba!";

    }

}, 1000);

/* =================================
   7. COPY ACCOUNT NUMBER
================================= */

const copyAccount = document.getElementById("copyAccount");
const accountNumber = document.getElementById("accountNumber");

copyAccount.addEventListener("click", async function () {

    const number = accountNumber.textContent.trim();

    try {

        await navigator.clipboard.writeText(number);

        copyAccount.textContent = "Berhasil Disalin!";

    } catch (error) {

        copyAccount.textContent = "Gagal Menyalin";

    }

});

/* =================================
   8. RSVP FORM
================================= */

const rsvpForm = document.getElementById("rsvpForm");

const rsvpMessage = document.getElementById("rsvpMessage");


rsvpForm.addEventListener("submit", function (event) {

    // MENCEGAH HALAMAN REFRESH
    event.preventDefault();


    // AMBIL DATA FORMULIR
    const guestName = document.getElementById("guestName").value;

    const attendance = document.getElementById("attendance").value;

    const guestCount = document.getElementById("guestCount").value;


    // TAMPILKAN HASIL KONFIRMASI
    rsvpMessage.textContent =
        "Terima kasih, " + guestName +
        "! Konfirmasi: " + attendance +
        ". Jumlah tamu: " + guestCount + " orang.";


    // RESET FORMULIR
    rsvpForm.reset();

});

/* =================================
   9. WEDDING WISHES
================================= */

const wishesForm = document.getElementById("wishesForm");
const wishesList = document.getElementById("wishesList");

wishesForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const wishName = document.getElementById("wishName").value.trim();
    const wishText = document.getElementById("wishText").value.trim();

    const wishItem = document.createElement("div");
    wishItem.classList.add("wish-item");

    const nameHeading = document.createElement("h3");
    nameHeading.textContent = wishName;

    const messageParagraph = document.createElement("p");
    messageParagraph.textContent = wishText;

    wishItem.appendChild(nameHeading);
    wishItem.appendChild(messageParagraph);

    wishesList.prepend(wishItem);

    wishesForm.reset();
});

/* =================================
   10. MUSIC BUTTON
================================= */


musicButton.addEventListener("click", function () {

    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicButton.textContent = "Pause Music";
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "Play Music";
    }

});