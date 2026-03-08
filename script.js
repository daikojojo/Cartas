function imagenAleatoria(){

    let numero = Math.floor(Math.random() * 12) + 1;

    let ruta = "imagenes/img" + numero + ".png";

    document.getElementById("imagen").src = ruta;

}