document.getElementById("botonSaludo").addEventListener("click", function() {
    alert("Hola, Gracias por visitar mi pagina");
});

const colores=["darkblue","blue","lightblue","skyblue","lightskyblue"];
let i=0;

setInterval(() => {
   document.body.style.transition="background-color 3s ease";
   document.body.style.backgroundColor=colores[i];
   i=(i+1)%colores.length; 
},5000);

document.getElementById("formContact").addEventListener("submit",function(e){
    e.preventDefault();
    const nombre=document.getElementById("nombre").Value;
    alert("¡Gracias por tumensaje,${nombre}! Me contactare contigo pronto.");
    this.reset();

})