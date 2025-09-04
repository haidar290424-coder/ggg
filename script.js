const slider = document.querySelector('.slider');
let counter = 0;
const images = document.querySelectorAll('.slider img');

setInterval(() => {
  counter++;
  if (counter >= images.length) {
    counter = 0;
  }
  slider.style.transform = `translateX(-${counter * 600}px)`;
}, 3000); // Ganti gambar setiap 3 detik
