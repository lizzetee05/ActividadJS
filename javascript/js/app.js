let btnsumar = document.getElementById("sumar");
btnsumar.addEventListener("click", realizarSuma);
function realizarSuma(){
    let numero1 = parseFloat(document.getElementById("numero1").value);
    //parseInt -> lo convierte  a entero
    let numero2 = parseFloat(document.getElementById("numero2").value);
    let mostrarResultado = document.getElementById("mostrarResultado");
    let resultado = numero1 + numero2;
    mostrarResultado.innerHTML="<p> El resultado es: " + resultado + "</p>"
    btnsumar.addEventListener("click ", realizarSuma);
}