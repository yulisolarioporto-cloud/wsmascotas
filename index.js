const express = require('express') //Framework
const mysql = require('mysql2') //Acceso BD
const bodyParser = require('body-parser') //Interactuar con JSON

const app = express()
app.use(bodyParser.json())

//Configuración de acceso
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbmascotas'
})

//Apertura de la conexión
db.connect((err) => {
  if (err) throw err;
  console.log("Conectado a la BD de mascotas")
})

//Puerto del servidor
const PORT = 3000

//*** SERVICIOS WEB ***//
//GET      : LEER
//POST     : CREAR
//PUT      : ACTUALIZAR
//DELETE   : ELIMINAR

//CREAR MASCOTA
app.post('/mascotas', (req, res) => { 

  //Deserialización de datos
  const { tipo, nombre, color, pesokg } = req.body

  const sql = "INSERT INTO mascotas (tipo,nombre,color,pesokg) VALUES (?,?,?,?)";

  db.query(sql, [tipo, nombre, color, pesokg], (err, results) => {

    if (err) {
      return res.status(500).send({
        success: false,
        message: 'No se concretó el registro'
      })
    }

    res.send({
      success: true,
      message: 'Nueva mascota registrada',
      id: results.insertId
    })

  })
})


//LISTAR MASCOTAS
app.get('/mascotas', (req, res) => { 

  const sql = "SELECT * FROM mascotas LIMIT 10"

  db.query(sql, (err, results) => { 

    if (err){
      return res.status(500).send({
        message: 'Error acceso a datos'
      })
    }

    res.json(results)

  })
})


//ACTUALIZAR
//Se enviará el ID por la URL(ENDPOINT)
//Se enviarán los datos por JSON 
app.put('/mascotas/:id', (req, res) => { 
  const {id}= req.params
  const{tipo, nombre, color, pesokg} = req.body
  const sql =  "UPDATE mascotas SET tipo = ?, nombre = ?, color= ?, pesokg=? WHERE id= ? "

  db.query(sql,[tipo, nombre, color, pesokg, id], (err,results)=> {
    if(err){
      res.status(500).send({
        success: false,
        message:'No se concretó la actualización'
      })
    }

    res.send({
      success: true,
      message:'Registro actualizado'
    })
  })
})


//ELIMINAR
//en un WS para eliminar se pasa la PK como parte de la ruta
//Ejemplo: DELETE- niwedservice.com/clientes/1

app.delete('/mascotas/:id', (req, res) => { 

  //¿De donde obtenemos el ID a borrar? => ENDPOINT (url)
  const {id} = req.params

  const sql = "DELETE FROM mascotas WHERE id = ?"

  db.query(sql,[id], (err,results ) => {

    //Cláusula de guarda
    if (err){
      return res.status(500).send({
        success:false,
        message: 'No se puede eliminar el registro' 
      })
    }

    if (results.affectedRows == 0 ){
      return res.status(404).send({
        success:false,
        message: 'No existe la mascota'
      })
    }

    res.send({
      success:true,
      message: 'Eliminado correctamente'
    })

  })

})


//Iniciar servidor
app.listen(PORT, () => { 
  console.log("Servidor iniciado correctamente en http://localhost:3000")
})