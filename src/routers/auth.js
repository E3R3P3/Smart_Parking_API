const express = require('express')
const router = express.Router()
const { getUser, registerUser } = require('../controllers/authController')

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  // Aquí puedes manejar la lógica de inicio de sesión
  try {
    // const user = await getUserByEmail(email)
    // if (!user) {
    //   return res.status(401).json({ error: 'Usuario no encontrado' })
    // }
    // const isValidPassword = await comparePasswords(email, password)
    // if (!isValidPassword) {
    //   return res.status(401).json({ error: 'Contraseña incorrecta' })
    // }
    // // Iniciar sesión
    // // req.session.user = user
    // const userRole = await getRoleByEmail(email)
    // console.log('Role fetched:', await getRoleByEmail(email))
    const dbUsers = await getUser(email) // Reemplaza con tu función real
    if (dbUsers[0].email !== email || dbUsers[0].password !== password) {
      return res.status(401).json({ error: 'Credenciales inválidas' })
    }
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

function createUser (name, lastName, email, password, age, role) {
  try {
    const userId = registerUser(name, lastName, email, password, age, role) // Implementa la lógica para registrar al usuario en la base de datos
    return userId
  } catch (error) {
    console.error('Error al crear el usuario:', error)
    throw new Error('Error al crear el usuario')
  }
}

async function getUserByEmail (inputUser) {
  // Implementa la lógica para obtener el usuario de la base de datos
  // Ejemplo:
  const dbUsers = await getUser(inputUser) // Reemplaza con tu función real
  // return users.find(user => user.email === email)
  // console.log('Comparing user:', dbUsers[0].email, 'with input:', inputUser)
  if (dbUsers === false) {
    console.log('User found:', inputUser)
    return false
  } else {
    console.log('User not found:', inputUser)
    return true
  }
}

module.exports = router
