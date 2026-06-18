const btnValidar = document.getElementById("btnValidar")

const contenedorErrores = document.getElementById("errores")


btnValidar.addEventListener("click", () => {
    contenedorErrores.innerHTML = "";

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const carrera = document.getElementById("carrera").value;
    const semestre = document.getElementById("semestre").value;
    const promedio = document.getElementById("promedio").value;
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;

    let errores = [];

    if (nombre === "")
        errores.push("Debes ingresar un nombre");

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (correo==="")
        errores.push("Debes ingresar un correo electronico");
    else if (!regexCorreo.test(correo)){
        errores.push("Debes ingresar un correo electronico valido");
    }


    if (carrera==="")
        errores.push("Debes ingresar una carrera");
    
    if (semestre==="")
        errores.push("Debes ingresar un semestre");
    
    if (promedio===""){
        errores.push("Debes ingresar un promedio");
    }else if(parseFloat(promedio)<1 || parseFloat(promedio)>7){
        errores.push("El promedio debe estar entre 1.0 y 7.0");
    }
    if (fechaNacimiento===""){
        errores.push("Debes ingresar una fecha")
    }
         
   if (errores.length > 0) {
    contenedorErrores.innerHTML = `
        <ul>
            ${errores.map(error => `<li>${error}</li>`).join("")}
        </ul>
    `;
} else {
    // crear un objeto
    const alumno = {
        nombre: nombre,
        correo: correo,
        carrera: carrera,
        semestre: semestre,
        promedio: promedio,
        fechaNacimiento: fechaNacimiento
    };

    localStorage.setItem(
        "alumno",
        JSON.stringify(alumno));

    window.location.href = "perfil.html";
}
});