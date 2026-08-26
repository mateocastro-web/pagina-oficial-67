const div_Entradas = document.getElementById("Entradas")
const div_Platosprincipales = document.getElementById("Platosprincipales")
const div_Bebidas = document.getElementById("Bebidas")
const div_Postres = document.getElementById("Postres")

function mostrarentradas (){
    div_Entradas.style.display = "block"
    div_Platosprincipales.style.display= "none"
    div_Bebidas.style.display= "none"
    div_Postres.style.display= "none"
}
function mostrarPlatosprincipal (){
    div_Entradas.style.display = "none"
    div_Platosprincipales.style.display= "block"
    div_Bebidas.style.display= "none"
    div_Postres.style.display= "none"
}
function mostrarBebidas (){
    div_Entradas.style.display = "none"
    div_Platosprincipales.style.display= "none"
    div_Bebidas.style.display= "block"
    div_Postres.style.display= "none"
}
function mostrarPostres (){
    div_Entradas.style.display = "none"
    div_Platosprincipales.style.display= "none"
    div_Bebidas.style.display= "none"
    div_Postres.style.display= "block"
}