const express = require('express')
const router = express.Router()
const { getUser, registerUser } = require('../controllers/authController')
const { getParkingSpots, getParkingSpotsEs, updateParkingSpots } = require('../controllers/parkingController')
const { requireRole } = require('../middleware/authMiddleware')

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  try {
    const dbUsers = await getUser(email)
    if (dbUsers[0].email !== email || dbUsers[0].password !== password) {
      return res.status(401).json({ error: 'Credenciales inválidas' })
    }
    req.session.userId = dbUsers[0].id // Guardar el ID del usuario en la sesión
    req.session.userRole = dbUsers[0].role // Guardar el rol del usuario en la sesión
    req.session.isLoggedIn = true // Marcar al usuario como autenticado
    // res.json({ success: true, message: 'Inicio de sesión exitoso' })
    // Redirigir al dashboard según el rol
    res.json({ success: true, message: 'Inicio de sesión exitoso', role: dbUsers[0].role })
  } catch (error) {
    console.error('Error en el inicio de sesión:', error)
    res.status(500).json({ success: false, error: 'Error del servidor' })
  }
})

router.post('/register', async (req, res) => {
  const { name, lastName, email, password, age, role } = req.body
  // Aquí puedes manejar la lógica de registro
  console.log('Registering user:', name, lastName, email, age, role)
  try {
    const existingUser = await getUserByEmail(email)
    if (existingUser) {
      return res.status(400).json({ error: 'El usuario ya existe' })
    } else if (password.length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' })
    }
    // const hashedPassword = await hashPassword(password)
    const userIsCreate = await createUser(name, lastName, email, password, age, role) // Implementa la función createUser para registrar al usuario
    if (userIsCreate) {
      res.json({ success: true, message: 'Registro exitoso' })
    } else {
      res.status(400).json({ success: false, error: 'Error al registrar el usuario' })
    }
  } catch (error) {
    console.error('Error en el registro:', error)
    res.status(500).json({ error: 'Error del servidor' })
  }
})

router.get('/spots', requireRole('admin'), async (req, res) => { // Prueba de getParkingSpots
  try {
    const Data = await getParkingSpots()
    res.json(Data)
  } catch (err) {
    res.status(500).json({ error: 'Error fetching Carros data' })
  }
})

router.get('/spotsEstablishment/:id', requireRole('admin'), async (req, res) => { // Prueba de getParkingSpots
  try {
    const Data = await getParkingSpotsEs(parseInt(req.params.id))
    res.json(Data)
  } catch (err) {
    res.status(500).json({ error: 'Error fetching Carros data' })
  }
})

router.post('/updateSpot', requireRole('admin'), async (req, res) => {
  const { id, status } = req.body
  try {
    const result = await updateParkingSpots(id, status)
    if (result) {
      res.json({ success: true, message: 'Spot updated successfully' })
    } else {
      res.status(400).json({ success: false, message: 'Failed to update spot' })
    }
  } catch (err) {
    console.error('Error updating spot:', err)
    res.status(500).json({ success: false, message: 'Error updating spot' })
  }
})

function createUser (name, lastName, email, password, age, role) {
  try {
    const userId = registerUser(name, lastName, email, password, age, role) // Implementa la lógica para registrar al usuario en la base de datos
    console.log('[auth] Usuario creado con ID:', userId)
    return true
  } catch (error) {
    console.error('Error al crear el usuario:', error)
    throw new Error('Error al crear el usuario')
  }
}

async function getUserByEmail (inputUser) {
  // Implementa la lógica para obtener el usuario de la base de datos
  // Ejemplo:
  const dbUsers = getUser(inputUser) // Reemplaza con tu función real
  // return users.find(user => user.email === email)
  // console.log('Comparing user:', dbUsers[0].email, 'with input:', inputUser)
  if (dbUsers === false) {
    console.log('User found:', inputUser)
    return true
  } else {
    console.log('User not found:', inputUser)
    return false
  }
}

module.exports = router
