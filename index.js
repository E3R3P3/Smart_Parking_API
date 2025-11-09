const express = require('express')
const session = require('express-session')// Importa el middleware de sesión
const app = express()

const port = process.env.PORT || 3333
const path = require('path')
// const { getUser } = require('./src/controllers/authController')
// const { getParkingSpots } = require('./src/controllers/parkingController')

const authRouter = require('./src/routers/auth')

const { requireRole, requireLogin } = require('./src/middleware/authMiddleware')
// Middleware para procesar datos de formularios y sesiones
app.use(express.urlencoded({ extended: true }))
app.set('view engine', 'ejs')
app.use(express.static(path.join(__dirname, 'public')))
app.use(session({ // Configuración de la sesión
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60 * 60 * 1000 } // 1 hour
}))
app.use(express.json())
app.use('/api', authRouter)

// app.get('/1', async (req, res) => { // Prueba de getUser
//   try {
//     const Data = await getUser('admin@example.com')
//     res.json(Data)

//     const email = Data[0].email

//     const password = Data[0].password

//     const role = Data[0].role

//     console.log(`Elmail: ${email} Password: ${password}, Role: ${role}`)
//   } catch (err) {
//     res.status(500).json({ error: 'Error fetching Carros data' })
//   }
// })

// app.get('/spots', requireRole('admin'), async (req, res) => { // Prueba de getParkingSpots
//   try {
//     const Data = await getParkingSpots()
//     res.json(Data)
//   } catch (err) {
//     res.status(500).json({ error: 'Error fetching Carros data' })
//   }
// })

app.get('/', (req, res) => { // Redirige según el estado de la sesión
  if (req.session.isLoggedIn) {
    return res.redirect(req.session.userRole === 'admin' ? '/dashboardadmin' : '/dashboarduser')
  }
  res.redirect('/login')
})

app.get('/login', (req, res) => {
  res.render('login')
})

// GET /logout: Cierra la sesión
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error(err)
    res.redirect('/login')
  })
})

app.get('/index', (req, res) => {
  res.render('index')
})

app.get('/home', (req, res) => {
  res.render('_index')
})

app.get('/401', (req, res) => {
  res.render('401')// Pagina de acceso denegado
})

app.get('/500', (req, res) => {
  res.render('500')// Pagina de error interno
})

app.get('/404', (req, res) => {
  res.render('404')// Pagina no encontrada
})

app.get('/register', (req, res) => {
  res.render('register')
})

app.get('/password', (req, res) => {
  res.render('password')
})

// Paginas solo para admins

app.get('/dashboardadmin', requireRole('admin'), (req, res) => {
  res.render('dashboardadmin', { userRole: req.session.userRole, email: req.session.userId })
})

app.get('/alertadmin', requireRole('admin'), (req, res) => {
  res.render('alertadmin', { userRole: req.session.userRole, email: req.session.userId })
})

app.get('/controlpaneladmin', requireRole('admin'), (req, res) => {
  res.render('controlpaneladmin', { userRole: req.session.userRole, email: req.session.userId })
})

// Paginas solo para users

app.get('/dashboarduser', requireLogin, (req, res) => {
  res.render('dashboarduser', { userRole: req.session.userRole, email: req.session.userId })
})

app.get('/reservationsuser', requireLogin, (req, res) => {
  res.render('reservationsuser', { userRole: req.session.userRole, email: req.session.userId })
})

app.get('/invoicesuser', requireLogin, (req, res) => {
  res.render('invoicesuser', { userRole: req.session.userRole, email: req.session.userId })
})
// Paginas de ejemplo ***********************************************************************************
app.get('/tables', (req, res) => {
  res.render('tables')
})

app.get('/charts', (req, res) => {
  res.render('charts')
})

app.get('/layout-static', (req, res) => {
  res.render('layout-static')
})

app.get('/layout-sidenav-light', (req, res) => {
  res.render('layout-sidenav-light')
})

// quiero redirigir los usuarios que intenten entrar en paginas que no existen a una pagina 404
app.use((req, res) => {
  res.status(404).render('404')
})

app.listen(port, () => {
  console.log(`Web corriendo en http://localhost:${port}`)
})
