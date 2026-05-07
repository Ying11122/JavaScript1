//  1- Pide al usuario dos números. Muestra el resultado de la resta de ambos, en pantalla y/o en consola

// 2- Pide al usuario que introduzca nombre, localidad donde vive y hobby. Que se muestre en una sola frase: "Te llamas XXX, vives en YYY, y te gusta ZZZ".

// 4- TIENDA ROPA

// Tienes un precio standard en euros de camisetas, uno de pantalones y uno de zapatos (tres variables)

// Preguntas al usuario: Cuántas camisetas quiere comprar, cuantos pantalones y cuantos zapatos, y al final le das el total de la compra. El total también debe guardarse en una variable aparte.

// EXTRA: 
// decir el precio además de en euros en dólares

document.getElementById("miTexto").innerHTML = "Resultados de mis ejercicios";

let num1 = parseInt(prompt("Escribe un número para restar"))
let num2 = parseInt(prompt("Escribe otro número más pequeño"))

let resultado = num1 - num2


//alert("El resultado de la resta es: " + resultado);  // Para que salga como alerta

document.getElementById("miTexto").innerHTML = ("El resultado de la resta es:" + resultado + "<br>");


let nombre = prompt("¿Cómo te llamas?");
let localidad = prompt("¿Dónde vives?");
let hobby = prompt("¿Cuál es tu hobby?");

let fraseLarga = "Te llamas " + nombre + ", vives en " + localidad + ", y te gusta " + hobby + ".";

//Para que apareza en la página
document.getElementById("miTexto").innerHTML += ("<br>" + fraseLarga + "<br>");


let precioCamiseta = 10;
let precioPantalon = 20;
let precioZapatos = 30;
let tipoCambioDolar = 1.17

let cantCamisetas = parseInt(prompt("¿Cuántas camisetas quieres?"))
let cantPantalones = parseInt(prompt("¿Cuántas pantalones quieres?"))
let cantZapatos = parseInt(prompt("¿Cuántas zapatos quieres?"))

let totalEuros = (precioCamiseta * cantCamisetas) + (precioPantalon * cantPantalones) + (precioZapatos * cantZapatos);
let totalDolares = totalEuros * tipoCambioDolar;

document.getElementById("miTexto").innerHTML += "<br>" + "El total de tu compra en Euros es:" + totalEuros + "€" + "<br>";
document.getElementById("miTexto").innerHTML += "<br>" + "El total de tu compra en Dólares es:" + totalDolares + "$";