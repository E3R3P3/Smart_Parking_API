// const { getUser, registerUser } = require('./authController')
let logged = true

async function getLoggedUser (newStatus) {
  if (typeof newStatus === 'boolean') {
    logged = newStatus
  }
  return logged
}

module.exports = getLoggedUser
