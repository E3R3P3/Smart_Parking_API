/* eslint-disable no-undef */
// Datos de ejemplo para los espacios de parqueo
const parkingSpaces = [
  // { id: 'A1', status: 'available' },
  // { id: 'A2', status: 'occupied' },
  // { id: 'A3', status: 'reserved' },
  // { id: 'A4', status: 'disabled' },
  // { id: 'B1', status: 'available' },
  // { id: 'B2', status: 'available' },
  // { id: 'B3', status: 'occupied' },
  // { id: 'B4', status: 'reserved' },
  // { id: 'C1', status: 'available' },
  // { id: 'C2', status: 'disabled' },
  // { id: 'C3', status: 'available' },
  // { id: 'C4', status: 'occupied' },
  // { id: 'D1', status: 'reserved' },
  // { id: 'D2', status: 'available' },
  // { id: 'D3', status: 'occupied' },
  // { id: 'D4', status: 'available' },
  // { id: 'E1', status: 'reserved' },
  // { id: 'E2', status: 'disabled' },
  // { id: 'E3', status: 'available' },
  // { id: 'E4', status: 'occupied' },
  // { id: 'F1', status: 'available' },
  // { id: 'F2', status: 'reserved' },
  // { id: 'F3', status: 'available' },
  // { id: 'F4', status: 'disabled' },
  // { id: 'G1', status: 'occupied' },
  // { id: 'G2', status: 'available' },
  // { id: 'G3', status: 'reserved' },
  // { id: 'G4', status: 'available' },
  // { id: 'H1', status: 'disabled' },
  // { id: 'H2', status: 'occupied' },
  // { id: 'H3', status: 'available' },
  // { id: 'H4', status: 'reserved' }
]
let establishmentId = 3 // Cambia este valor según el establecimiento seleccionado
// Obtener datos desde la API en la ruta /3 y actualizar parkingSpaces
async function fetchParkingSpacesFromAPI () {
  try {
    const response = await fetch(`/api/spotsEstablishment/${establishmentId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    if (response.ok) {
    // Reemplazar contenido del arreglo existente (manteniendo la referencia para que generateParkingGrid lo use)
      const data = await response.json()
      // alert('Cargando datos de espacios de parqueo del establecimiento ID: ' + establishmentId)
      if (!Array.isArray(data)) throw new Error('Respuesta inválida: se esperaba un arreglo')
      parkingSpaces.length = 0 // Vaciar el arreglo existente
      data.forEach(item => {
        // Asegurarse de que cada item tenga id y status
        if (item.spot_number && item.state) {
          parkingSpaces.push({ id: item.spot_number, status: item.state })
        }
      })
      generateParkingGrid()
    } else {
      throw new Error(`HTTP ${response.status}`)
    }
  } catch (err) {
    console.error('Error al cargar espacios desde /2:', err)
    // alert('No se pudieron obtener los datos del servidor.')
  }
}

// Generar la cuadrícula de parqueos
function generateParkingGrid () {
  const parkingGrid = document.getElementById('parkingGrid')
  parkingGrid.innerHTML = ''

  parkingSpaces.forEach(space => {
    const spaceElement = document.createElement('div')
    spaceElement.className = `parking-space space-${space.status}`
    spaceElement.innerHTML = `
                    <div class="space-id">${space.id}</div>
                    <div class="space-status space-status-${space.status}">
                        ${getStatusText(space.status)}
                    </div>
                    <div class="space-actions">
                        <button class="space-action" onclick="setSpaceStatus('${space.id}', 'available')">
                            <i class="fas fa-check-circle"></i>
                        </button>
                        <button class="space-action" onclick="setSpaceStatus('${space.id}', 'reserved')">
                            <i class="fas fa-calendar-check"></i>
                        </button>
                        <button class="space-action" onclick="setSpaceStatus('${space.id}', 'disabled')">
                            <i class="fas fa-ban"></i>
                        </button>
                    </div>
                `

    parkingGrid.appendChild(spaceElement)
  })
}

// Obtener texto para el estado
function getStatusText (status) {
  const statusText = {
    available: 'Disponible',
    occupied: 'Ocupado',
    reserved: 'Reservado',
    disabled: 'Deshabilitado'
  }
  return statusText[status]
}

// Cambiar estado de un espacio
// eslint-disable-next-line no-unused-vars
async function setSpaceStatus (spaceId, newStatus) {
  const space = parkingSpaces.find(s => s.id === spaceId)
  if (space) {
    space.status = newStatus
    try {
      const response = await fetch('/api/updateSpot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          spotNumber: spaceId,
          status: newStatus,
          id: establishmentId
        })
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
    } catch (error) {
      console.error('Error updating spot status:', error)
    }

    generateParkingGrid()

    // Mostrar mensaje de confirmación
    // alert(`El espacio ${spaceId} ha sido actualizado a: ${getStatusText(newStatus)}`)
  }
}

// Cambiar centro comercial
document.getElementById('mall-select').addEventListener('change', function () {
  const mallName = this.options[this.selectedIndex].text
  document.querySelector('.selected-mall span').textContent = `${mallName} - Nivel 1`
  // alert(`Centro comercial cambiado a: ${mallName}`)
  if (mallName === 'Blue Mall') {
    establishmentId = 1
  } else if (mallName === 'Sambil Santo Domingo') {
    establishmentId = 2
  } else if (mallName === 'Ágora Mall') {
    establishmentId = 3
  } else if (mallName === 'Coral Mall') {
    establishmentId = 4
  } else if (mallName === 'Acropolis') {
    establishmentId = 5
  } else if (mallName === 'Downtown Center') {
    establishmentId = 6
  } else if (mallName === 'Galería 360') {
    establishmentId = 7
  }

  fetchParkingSpacesFromAPI()
  // generateParkingGrid()
})

// Guardar configuración
document.querySelector('.settings-panel .btn-primary').addEventListener('click', function () {
  const hourlyRate = document.getElementById('hourly-rate').value
  const reservationTime = document.getElementById('reservation-time').value
  const maxReservation = document.getElementById('max-reservation').value
  const gracePeriod = document.getElementById('grace-period').value

  // eslint-disable-next-line quotes
  alert(`Configuración guardada exitosamente:\n\n` +
        `Tarifa por hora: RD$ ${hourlyRate}\n` +
        `Tiempo de reserva: ${reservationTime} minutos\n` +
        `Tiempo máximo de reserva: ${maxReservation} horas\n` +
        `Periodo de gracia: ${gracePeriod} minutos`)
})

// Restablecer valores
document.querySelector('.settings-panel .btn-secondary').addEventListener('click', function () {
  document.getElementById('hourly-rate').value = '75.00'
  document.getElementById('reservation-time').value = '15'
  document.getElementById('max-reservation').value = '3'
  document.getElementById('grace-period').value = '10'
})

// Inicializar la cuadrícula
// generateParkingGrid()

// Cargar datos al iniciar la página
fetchParkingSpacesFromAPI()
