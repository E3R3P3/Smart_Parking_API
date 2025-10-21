// const { getUser, registerUser } = require('./authController')
let logged = false

function getLoggedUser (newStatus) {
  if (typeof newStatus === 'boolean') {
    logged = newStatus
  }
  return logged
}

module.exports = getLoggedUser
