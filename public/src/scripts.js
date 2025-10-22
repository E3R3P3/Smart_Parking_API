// const {getparking } = require('./public/src/DB/test-connection.js');

/*!
* Start Bootstrap - SB Admin v7.0.7 (https://startbootstrap.com/template/sb-admin)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-sb-admin/blob/master/LICENSE)
*/
//
// Scripts
//
// eslint-disable-next-line no-unused-vars
// const loginButton = document.getElementById('loginButton')
// const createAccountBtn = document.getElementById('createAccountBtn')
console.log('Scripts loaded')

window.addEventListener('DOMContentLoaded', event => {
  const loginButton = document.getElementById('loginButton')
  const createAccountBtn = document.getElementById('createAccountBtn')
  const inputPassword = document.getElementById('inputPassword')
  const inputEmail = document.getElementById('inputEmail')
  const loginHeader = document.getElementById('loginHeader')

  if (loginButton) {
    loginButton.addEventListener('click', loginUser)
  }

  if (createAccountBtn) {
    createAccountBtn.addEventListener('click', createNewUser)
  }

  if (inputEmail) {
    inputEmail.addEventListener('click', () => {
      loginHeader.innerHTML = '<h3 id="loginHeader" class="text-center font-weight-light my-4">Login</h3>'
    })
  }

  if (inputPassword) {
    inputPassword.addEventListener('click', () => {
      loginHeader.innerHTML = '<h3 id="loginHeader" class="text-center font-weight-light my-4">Login</h3>'
    })
  }

  inputPassword.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      loginButton.click() // Simula el clic en el botón de login
      // Puedes acceder al valor con input.value
    }
  })

  const sidebarToggle = document.body.querySelector('#sidebarToggle')
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', event => {
      event.preventDefault()
      document.body.classList.toggle('sb-sidenav-toggled')
      // eslint-disable-next-line no-undef
      localStorage.setItem('sb|sidebar-toggle', document.body.classList.contains('sb-sidenav-toggled'))
    })
  }
})

async function loginUser () {
  const email = document.getElementById('inputEmail').value
  const password = document.getElementById('inputPassword').value
  const loginHeader = document.getElementById('loginHeader')
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })
    if (response.ok) {
      // eslint-disable-next-line no-undef
      // alert(`${response.status} Login successful!`
      const responseData = await response.json()
      // console.log(responseData.role)
      loginHeader.innerHTML = `<h3 id="loginHeader" class="text-center font-weight-light my-4" style="color: green;">${responseData.message}</h3>`
      // window.location.href = '/index'
      if (responseData.role === 'user') {
        window.location.href = '/dashboarduser'
      } else if (responseData.role === 'admin') {
        window.location.href = '/dashboardadmin'
      }
    } else {
      const errorData = await response.json()
      // eslint-disable-next-line no-undef
      loginHeader.innerHTML = '<h3 id="loginHeader" class="text-center font-weight-light my-4" style="color: red;">Login failed!</h3>'
      console.error(`Error: ${errorData.error}`)
    }
  } catch (error) {
    console.error('Error during login:', error)
    // eslint-disable-next-line no-undef
    alert('An error occurred during login. Please try again.')
  }
}

async function createNewUser () {
  const firstName = document.getElementById('inputFirstName')
  const name = firstName.value.trim()
  const lastName = document.getElementById('inputLastName').value.trim()
  const email = document.getElementById('inputEmailRegister').value
  const password = document.getElementById('inputPasswordRegister').value
  const age = document.getElementById('inputAge').value
  const role = document.getElementById('inputRole').value
  // console.log(`Creating user: ${name}, ${lastName}, ${email}, ${age}, ${role}`)

  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, lastName, email, password, age, role })
    })

    if (response.ok) {
      // eslint-disable-next-line no-undef
      alert('Registration successful!')
      // alert(`${response.status} Registration successful!`)
      console.log(response.message)
      window.location.href = '/login'
    } else {
      const errorData = await response.json()
      // eslint-disable-next-line no-undef
      alert(`Error: ${errorData.error}`)
    }
  } catch (error) {
    console.error('Error during registration:', error)
    // eslint-disable-next-line no-undef
    alert('An error occurred during registration. Please try again.')
  }
}

// loginButton.addEventListener('click', () => {
//   loginUser()
// })

// createAccountBtn.addEventListener('click', () => {
//   createNewUser()
// })
