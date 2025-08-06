// const mysql = require('mysql2/promise')
// const config = require('./connection')

// async function getUser (str) {
//   let pool
//   console.log(`Fetching user data for: ${str}`)
//   try {
//     // Crear el pool de conexiones
//     pool = await mysql.createPool(config)

//     // Realizar la consulta con parámetros para evitar inyección SQL
//     const [rows] = await pool.query('select * from users where name = ?', [str])
//     console.log('Rows fetched:', rows[0].name, rows[0].password)
//     return [rows[0].name, rows[0].password] // Retorna las filas obtenidas
//   } catch (err) {
//     // console.error('SQL error', err.message)
//     console.error('SQL error')
//     throw err
//   } finally {
//     // Cerrar el pool para liberar recursos
//     if (pool) await pool.end()
//   }
// }

// module.exports = getUser
