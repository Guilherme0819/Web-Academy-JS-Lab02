const displayedImage = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');

const btn = document.querySelector('button');
const overlay = document.querySelector('.overlay');

/* Loop para criar as miniaturas */
for (let i = 1; i <= 5; i++) {
  const newImage = document.createElement('img');
  const imagePath = `images/pic${i}.jpg`;
  newImage.setAttribute('src', imagePath);
  newImage.setAttribute('alt', `Thumbnail for image ${i}`);
  thumbBar.appendChild(newImage);

  /*clique nas miniaturas */
  newImage.onclick = function(event) {
    const clickedImageSrc = event.target.src;
    displayedImage.setAttribute('src', clickedImageSrc);
  }
}

/* botão Darken/Lighten */
btn.onclick = function() {
  const currentClass = btn.getAttribute('class');
  if (currentClass === 'dark') {
    btn.setAttribute('class', 'light');
    btn.textContent = 'Lighten';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
  } else {
    btn.setAttribute('class', 'dark');
    btn.textContent = 'Darken';
    overlay.style.backgroundColor = 'rgba(0,0,0,0)';
  }
}