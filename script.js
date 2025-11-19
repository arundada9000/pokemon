const smallImgs = document.querySelectorAll(".small-img");
const mainImg = document.getElementById("mainImg");
const audio = document.querySelector("audio");

const centerX = 45; // Percentage based center of container
const centerY = 45;
const radius = 38; // Circle radius in percent

// Position small images in circle
setTimeout(() => {
  smallImgs.forEach((img, index) => {
    const angle = (index / smallImgs.length) * 2 * Math.PI;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    img.style.left = `${x}%`;
    img.style.top = `${y}%`;
    img.classList.add("small-img1");
    mainImg.style.opacity = 1;

    img.addEventListener("click", () => {
      const musicFile = img.getAttribute("data-music");
      audio.src = musicFile;
      audio.play();

      document.body.style.backgroundColor = img.dataset.bg;

      mainImg.src = img.src;
      mainImg.alt = img.alt;
      removeSelected();
      img.classList.add("selected-img");
    });
  });
}, 500);

function removeSelected() {
  mainImg.classList.remove("changed-main");
  setTimeout(() => {
    mainImg.classList.add("changed-main");
  }, 10);
  smallImgs.forEach((img) => {
    img.classList.remove("selected-img");
  });
}
