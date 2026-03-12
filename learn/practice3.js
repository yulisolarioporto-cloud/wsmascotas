//Objeto 
const lenguajes= {
compilados:["Java","C","C++"],
interpretados:["Python","PHP","Javascript"]
}

const body= {
  apellidos:"Solari Oporto",
  nombres:"Yuliana",
  edad:19,
  estaCasado:true,
  direccion: "Chincha",
  especialidad: "Ingenieria Software"
}

const{apellidos,nombres,edad,estaCasado,direccion,especialidad}= body


/*const apellidos = body.apellidos
const nombres= body.nombres
const edad = body.edad
const estaCasado = body.estaCasado
*/
console.log(apellidos,nombres,edad,estaCasado,direccion,especialidad)
