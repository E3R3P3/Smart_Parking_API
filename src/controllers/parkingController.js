const mysql = require('mysql2/promise')
const config = require('../config/database')

async function getParkingSpots () {
  let pool
  //   console.log(`Fetching user data for: ${str}`)
  try {
    // Crear el pool de conexiones
    pool = await mysql.createPool(config)

    // Realizar la consulta con parámetros para evitar inyección SQL
    const [rows] = await pool.query('SELECT * FROM parking_spots')
    console.log('[getParkingSpots] Rows fetched:', rows)
    return rows
  } catch (err) {
    console.error('[getParkingSpots] SQL error', err.message)
    return false
  } finally {
    // Cerrar el pool para liberar recursos
    if (pool) await pool.end()
  }
}
async function getParkingSpotsEs (Id) {
  let pool
  //   console.log(`Fetching user data for: ${str}`)
  try {
    // Crear el pool de conexiones
    pool = await mysql.createPool(config)

    // Realizar la consulta con parámetros para evitar inyección SQL
    const [rows] = await pool.query('select*from parking_spots where establishmentID = ?', [Id])
    // console.log('[getParkingSpots] Rows fetched:', rows)
    return rows
  } catch (err) {
    console.error('[getParkingSpots] SQL error', err.message)
    return false
  } finally {
    // Cerrar el pool para liberar recursos
    if (pool) await pool.end()
  }
}

async function setParkingSpotsEs (spotNumber, status, Id) {
  let pool
  //   console.log(`Fetching user data for: ${str}`)
  try {
    // Crear el pool de conexiones
    pool = await mysql.createPool(config)

    // Realizar la consulta con parámetros para evitar inyección SQL
    const [rows] = await pool.query('UPDATE parking_spots SET state = ? WHERE spot_number = ? AND establishmentID = ?', [status, spotNumber, Id])
    console.log('[setParkingSpotsEs] Rows affected:', rows.affectedRows)
    return rows.affectedRows > 0
  } catch (err) {
    console.error('[setParkingSpotsEs] SQL error', err.message)
    return false
  } finally {
    // Cerrar el pool para liberar recursos
    if (pool) await pool.end()
  }
}

module.exports = { getParkingSpots, getParkingSpotsEs, setParkingSpotsEs }
