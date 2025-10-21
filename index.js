const express = require('express')
const app = express()

const port = process.env.PORT || 3333
const path = require('path')
const { getUser } = require('./src/config/database')
const authRouter = require('./src/routers/auth')
const getLoggedUser = require('./src/controllers/userController')

app.set('view engine', 'ejs')
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())
app.use('/api', authRouter)

app.get('/1', async (req, res) => {
  try {
    const Data = await getUser('admin@example.com')
    res.json(Data)

    const usaerID = Data[0].usaerID

    const name = Data[0].name

    const lastName = Data[0].lastName

    const email = Data[0].email

    const password = Data[0].password

    const age = Data[0].age

    const role = Data[0].role

    console.log(`ID: ${usaerID}, Name: ${name}, Last Name: ${lastName}, Elmail: ${email} Password: ${password}, Age: ${age}, Role: ${role}`)
  } catch (err) {
    res.status(500).json({ error: 'Error fetching Carros data' })
  }
})

app.get('/login', (req, res) => {
  res.render('login')
})

app.get('/', (req, res) => {
  res.render('login')
})

app.get('/index', (req, res) => {
  res.render('index')
})

app.get('/home', (req, res) => {
  res.render('index')
})

app.get('/401', (req, res) => {
  res.render('401')
})

app.get('/500', (req, res) => {
  res.render('500')
})

app.get('/404', (req, res) => {
  res.render('404')
})

app.get('/register', (req, res) => {
  res.render('register')
})

app.get('/password', (req, res) => {
  res.render('password')
})

app.get('/dashboardadmin', (req, res) => {
  const loggedUser = getLoggedUser()
  // console.log('Logged user status:', loggedUser)
  if (loggedUser === true) {
    res.render('dashboardadmin')
  } else {
    res.render('401')
  }
})

app.get('/alertadmin', (req, res) => {
  res.render('alertadmin')
})

app.get('/controlpaneladmin', (req, res) => {
  res.render('controlpaneladmin')
})

app.get('/dashboarduser', (req, res) => {
  res.render('dashboarduser')
})

app.get('/reservationsuser', (req, res) => {
  res.render('reservationsuser')
})

app.get('/invoicesuser', (req, res) => {
  res.render('invoicesuser')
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

app.listen(port, () => {
  console.log(`Web corriendo en http://localhost:${port}`)
})
