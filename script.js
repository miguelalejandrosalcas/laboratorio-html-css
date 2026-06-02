document.getElementById('titulo').style.color = "blue";

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

let tituloIncre = document.querySelector('.tituloIncre');
let tituloDecre = document.querySelector('.titulo-dec');

let botonIncremento = document.getElementById('btn-aumentador');
let botonDecremento = document.getElementById('btn-decrementador');



let contador1 = 0;
botonIncremento.addEventListener('click', function() {
    contador1++;
    tituloIncre.innerHTML = contador1;
    if(contador1 % 10 == 0) {
        botonIncremento.style.backgroundColor = getRandomColor();
        tituloIncre.style.backgroundColor = getRandomColor();
    }
});

botonDecremento.addEventListener('click', function() {
    contador1--;
    tituloIncre.innerHTML = contador1;
    if(contador1 % -10 == 0) {
        botonDecremento.style.backgroundColor = getRandomColor();
        tituloIncre.style.backgroundColor = getRandomColor();
    }
});