import "bootstrap";
import "./style.css";


window.onload = function() {
  // Arrays con las partes de la excusa
  let who = ['The dog', 'My grandma', 'The mailman', 'A lonely jogger'];
  let action = ['ate', 'peed', 'crushed', 'kicked'];
  let what = ['my homework', 'my phone', 'the car', 'my sandwich'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'on the street'];

  // Función que genera una excusa aleatoria
  function generateExcuse() {
    let whoIndex = Math.floor(Math.random() * who.length);
    let actionIndex = Math.floor(Math.random() * action.length);
    let whatIndex = Math.floor(Math.random() * what.length);
    let whenIndex = Math.floor(Math.random() * when.length);

    return `${who[whoIndex]} ${action[actionIndex]} ${what[whatIndex]} ${when[whenIndex]}`;
  }

  // Insertamos la excusa en el HTML
  document.getElementById("excuse").innerHTML = generateExcuse();
};
