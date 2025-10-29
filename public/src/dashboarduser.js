// Función para inicializar datos si no existen
function initializeData () {
  // eslint-disable-next-line no-undef
  if (!localStorage.getItem('parkingSystemData')) {
    const initialData = {
      malls: [
        {
          id: 'agora',
          name: 'Ágora Mall',
          address: 'Av. Abraham Lincoln, Santo Domingo',
          levels: [
            {
              name: 'Nivel 1',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 150 },
                { id: 'A2', status: 'available', size: 'Estándar', distance: 145 },
                { id: 'A3', status: 'occupied', size: 'Estándar', distance: 140 },
                { id: 'A4', status: 'available', size: 'Grande', distance: 135 },
                { id: 'B1', status: 'reserved', size: 'Estándar', distance: 130 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 125 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 120 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 115 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 110 },
                { id: 'C2', status: 'reserved', size: 'Grande', distance: 105 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 100 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 95 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 90 },
                { id: 'D2', status: 'available', size: 'Estándar', distance: 85 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 80 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 75 }
              ]
            },
            {
              name: 'Nivel 2',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 70 },
                { id: 'A2', status: 'occupied', size: 'Grande', distance: 65 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 60 },
                { id: 'A4', status: 'available', size: 'Estándar', distance: 55 },
                { id: 'B1', status: 'reserved', size: 'Grande', distance: 50 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 45 },
                { id: 'B3', status: 'occupied', size: 'Estándar', distance: 40 },
                { id: 'B4', status: 'available', size: 'Grande', distance: 35 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 30 },
                { id: 'C2', status: 'reserved', size: 'Estándar', distance: 25 },
                { id: 'C3', status: 'available', size: 'Grande', distance: 20 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 15 },
                { id: 'D1', status: 'available', size: 'Estándar', distance: 10 },
                { id: 'D2', status: 'available', size: 'Grande', distance: 5 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 10 },
                { id: 'D4', status: 'available', size: 'Estándar', distance: 15 }
              ]
            },
            {
              name: 'Nivel 3',
              spaces: [
                { id: 'A1', status: 'available', size: 'Grande', distance: 20 },
                { id: 'A2', status: 'occupied', size: 'Estándar', distance: 25 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 30 },
                { id: 'A4', status: 'reserved', size: 'Grande', distance: 35 },
                { id: 'B1', status: 'available', size: 'Estándar', distance: 40 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 45 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 50 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 55 },
                { id: 'C1', status: 'reserved', size: 'Estándar', distance: 60 },
                { id: 'C2', status: 'available', size: 'Grande', distance: 65 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 70 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 75 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 80 },
                { id: 'D2', status: 'reserved', size: 'Estándar', distance: 85 },
                { id: 'D3', status: 'available', size: 'Estándar', distance: 90 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 95 }
              ]
            }
          ],
          stats: {
            totalSpaces: 48,
            availableSpaces: 30,
            avgSearchTime: 6.5,
            occupancyRate: 19, // aprox. (occupied 9 / 48)
            activeReservations: 9
          }
        },

        // Ahora Sambil con la misma cantidad/estructura de espacios que Ágora
        {
          id: 'sambil',
          name: 'Sambil Santo Domingo',
          address: 'Av. John F. Kennedy, Santo Domingo',
          levels: [
            // copiado igual que Ágora (Nivel 1..3)
            {
              name: 'Nivel 1',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 160 },
                { id: 'A2', status: 'available', size: 'Estándar', distance: 155 },
                { id: 'A3', status: 'available', size: 'Grande', distance: 150 },
                { id: 'A4', status: 'occupied', size: 'Estándar', distance: 145 },
                { id: 'B1', status: 'reserved', size: 'Estándar', distance: 140 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 135 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 130 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 125 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 120 },
                { id: 'C2', status: 'reserved', size: 'Grande', distance: 115 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 110 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 105 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 100 },
                { id: 'D2', status: 'available', size: 'Estándar', distance: 95 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 90 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 85 }
              ]
            },
            {
              name: 'Nivel 2',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 80 },
                { id: 'A2', status: 'occupied', size: 'Grande', distance: 75 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 70 },
                { id: 'A4', status: 'available', size: 'Estándar', distance: 65 },
                { id: 'B1', status: 'reserved', size: 'Grande', distance: 60 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 55 },
                { id: 'B3', status: 'occupied', size: 'Estándar', distance: 50 },
                { id: 'B4', status: 'available', size: 'Grande', distance: 45 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 40 },
                { id: 'C2', status: 'reserved', size: 'Estándar', distance: 35 },
                { id: 'C3', status: 'available', size: 'Grande', distance: 30 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 25 },
                { id: 'D1', status: 'available', size: 'Estándar', distance: 20 },
                { id: 'D2', status: 'available', size: 'Grande', distance: 15 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 10 },
                { id: 'D4', status: 'available', size: 'Estándar', distance: 5 }
              ]
            },
            {
              name: 'Nivel 3',
              spaces: [
                { id: 'A1', status: 'available', size: 'Grande', distance: 10 },
                { id: 'A2', status: 'occupied', size: 'Estándar', distance: 15 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 20 },
                { id: 'A4', status: 'reserved', size: 'Grande', distance: 25 },
                { id: 'B1', status: 'available', size: 'Estándar', distance: 30 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 35 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 40 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 45 },
                { id: 'C1', status: 'reserved', size: 'Estándar', distance: 50 },
                { id: 'C2', status: 'available', size: 'Grande', distance: 55 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 60 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 65 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 70 },
                { id: 'D2', status: 'reserved', size: 'Estándar', distance: 75 },
                { id: 'D3', status: 'available', size: 'Estándar', distance: 80 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 85 }
              ]
            }
          ],
          stats: {
            totalSpaces: 48,
            availableSpaces: 30,
            avgSearchTime: 5.2,
            occupancyRate: 19,
            activeReservations: 9
          }
        },

        // Blue Mall con misma estructura
        {
          id: 'blue',
          name: 'Blue Mall',
          address: 'Av. Winston Churchill, Santo Domingo',
          levels: [
            {
              name: 'Nivel 1',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 120 },
                { id: 'A2', status: 'occupied', size: 'Estándar', distance: 115 },
                { id: 'A3', status: 'available', size: 'Grande', distance: 110 },
                { id: 'A4', status: 'occupied', size: 'Estándar', distance: 105 },
                { id: 'B1', status: 'reserved', size: 'Estándar', distance: 100 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 95 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 90 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 85 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 80 },
                { id: 'C2', status: 'reserved', size: 'Grande', distance: 75 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 70 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 65 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 60 },
                { id: 'D2', status: 'available', size: 'Estándar', distance: 55 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 50 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 45 }
              ]
            },
            {
              name: 'Nivel 2',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 40 },
                { id: 'A2', status: 'occupied', size: 'Grande', distance: 35 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 30 },
                { id: 'A4', status: 'available', size: 'Estándar', distance: 25 },
                { id: 'B1', status: 'reserved', size: 'Grande', distance: 20 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 15 },
                { id: 'B3', status: 'occupied', size: 'Estándar', distance: 10 },
                { id: 'B4', status: 'available', size: 'Grande', distance: 5 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 10 },
                { id: 'C2', status: 'reserved', size: 'Estándar', distance: 15 },
                { id: 'C3', status: 'available', size: 'Grande', distance: 20 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 25 },
                { id: 'D1', status: 'available', size: 'Estándar', distance: 30 },
                { id: 'D2', status: 'available', size: 'Grande', distance: 35 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 40 },
                { id: 'D4', status: 'available', size: 'Estándar', distance: 45 }
              ]
            },
            {
              name: 'Nivel 3',
              spaces: [
                { id: 'A1', status: 'available', size: 'Grande', distance: 50 },
                { id: 'A2', status: 'occupied', size: 'Estándar', distance: 55 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 60 },
                { id: 'A4', status: 'reserved', size: 'Grande', distance: 65 },
                { id: 'B1', status: 'available', size: 'Estándar', distance: 70 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 75 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 80 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 85 },
                { id: 'C1', status: 'reserved', size: 'Estándar', distance: 90 },
                { id: 'C2', status: 'available', size: 'Grande', distance: 95 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 100 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 105 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 110 },
                { id: 'D2', status: 'reserved', size: 'Estándar', distance: 115 },
                { id: 'D3', status: 'available', size: 'Estándar', distance: 120 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 125 }
              ]
            }
          ],
          stats: {
            totalSpaces: 48,
            availableSpaces: 30,
            avgSearchTime: 4.8,
            occupancyRate: 19,
            activeReservations: 9
          }
        },

        // Galería 360 con misma estructura
        {
          id: 'galeria',
          name: 'Galería 360',
          address: 'Av. John F. Kennedy esq. Av. Ortega y Gasset, Santo Domingo',
          levels: [
            {
              name: 'Nivel 1',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 140 },
                { id: 'A2', status: 'occupied', size: 'Estándar', distance: 135 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 130 },
                { id: 'A4', status: 'available', size: 'Grande', distance: 125 },
                { id: 'B1', status: 'reserved', size: 'Estándar', distance: 120 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 115 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 110 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 105 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 100 },
                { id: 'C2', status: 'reserved', size: 'Grande', distance: 95 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 90 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 85 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 80 },
                { id: 'D2', status: 'available', size: 'Estándar', distance: 75 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 70 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 65 }
              ]
            },
            {
              name: 'Nivel 2',
              spaces: [
                { id: 'A1', status: 'available', size: 'Estándar', distance: 60 },
                { id: 'A2', status: 'occupied', size: 'Grande', distance: 55 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 50 },
                { id: 'A4', status: 'available', size: 'Estándar', distance: 45 },
                { id: 'B1', status: 'reserved', size: 'Grande', distance: 40 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 35 },
                { id: 'B3', status: 'occupied', size: 'Estándar', distance: 30 },
                { id: 'B4', status: 'available', size: 'Grande', distance: 25 },
                { id: 'C1', status: 'available', size: 'Estándar', distance: 20 },
                { id: 'C2', status: 'reserved', size: 'Estándar', distance: 15 },
                { id: 'C3', status: 'available', size: 'Grande', distance: 10 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 5 },
                { id: 'D1', status: 'available', size: 'Estándar', distance: 10 },
                { id: 'D2', status: 'available', size: 'Grande', distance: 15 },
                { id: 'D3', status: 'reserved', size: 'Estándar', distance: 20 },
                { id: 'D4', status: 'available', size: 'Estándar', distance: 25 }
              ]
            },
            {
              name: 'Nivel 3',
              spaces: [
                { id: 'A1', status: 'available', size: 'Grande', distance: 30 },
                { id: 'A2', status: 'occupied', size: 'Estándar', distance: 35 },
                { id: 'A3', status: 'available', size: 'Estándar', distance: 40 },
                { id: 'A4', status: 'reserved', size: 'Grande', distance: 45 },
                { id: 'B1', status: 'available', size: 'Estándar', distance: 50 },
                { id: 'B2', status: 'available', size: 'Estándar', distance: 55 },
                { id: 'B3', status: 'occupied', size: 'Grande', distance: 60 },
                { id: 'B4', status: 'available', size: 'Estándar', distance: 65 },
                { id: 'C1', status: 'reserved', size: 'Estándar', distance: 70 },
                { id: 'C2', status: 'available', size: 'Grande', distance: 75 },
                { id: 'C3', status: 'available', size: 'Estándar', distance: 80 },
                { id: 'C4', status: 'occupied', size: 'Estándar', distance: 85 },
                { id: 'D1', status: 'available', size: 'Grande', distance: 90 },
                { id: 'D2', status: 'reserved', size: 'Estándar', distance: 95 },
                { id: 'D3', status: 'available', size: 'Estándar', distance: 100 },
                { id: 'D4', status: 'available', size: 'Grande', distance: 105 }
              ]
            }
          ],
          stats: {
            totalSpaces: 48,
            availableSpaces: 30,
            avgSearchTime: 5.0,
            occupancyRate: 19,
            activeReservations: 9
          }
        }
      ],
      reservations: []
    }

    // eslint-disable-next-line no-undef
    localStorage.setItem('parkingSystemData', JSON.stringify(initialData))
  }
}

// Función para obtener los datos
function getAppData () {
  // eslint-disable-next-line no-undef
  return JSON.parse(localStorage.getItem('parkingSystemData'))
}

// Función para guardar datos
function saveAppData (data) {
  // eslint-disable-next-line no-undef
  localStorage.setItem('parkingSystemData', JSON.stringify(data))
}

// Inicializamos los datos al cargar la página
initializeData()

document.addEventListener('DOMContentLoaded', function () {
  const appData = getAppData()
  let selectedSpace = null
  let currentLevel = null
  let currentMall = null

  // Variables para el carrusel de pago
  const paymentOverlay = document.getElementById('paymentOverlay')
  const closePayment = document.getElementById('closePayment')
  const prevBtn = document.getElementById('prevBtn')
  const nextBtn = document.getElementById('nextBtn')
  const finishBtn = document.getElementById('finishPayment')
  const steps = [document.getElementById('step1'), document.getElementById('step2'), document.getElementById('step3')]
  const pages = [document.getElementById('page1'), document.getElementById('page2'), document.getElementById('page3')]
  let currentStep = 0

  // Métodos de pago
  const paymentMethods = document.querySelectorAll('.payment-method')
  let selectedMethod = null

  // Generar espacios de estacionamiento basados en los datos JSON
  function generateParkingSpaces () {
    const currentMallId = document.getElementById('mall-select').value
    currentMall = appData.malls.find(m => m.id === currentMallId)

    const levelContents = document.querySelectorAll('.level-content')

    levelContents.forEach((content, index) => {
      content.innerHTML = '' // Limpiar contenido existente

      if (currentMall && currentMall.levels[index]) {
        const level = currentMall.levels[index]

        level.spaces.forEach(space => {
          const spaceElement = document.createElement('div')
          spaceElement.className = `parking-space ${space.status}`
          spaceElement.textContent = space.id
          spaceElement.dataset.spaceId = space.id
          spaceElement.dataset.level = level.name

          spaceElement.addEventListener('click', function () {
            selectSpace(this, space, level.name)
          })

          content.appendChild(spaceElement)
        })
      }
    })

    updateMallStats(currentMall)
  }

  // Función para seleccionar un espacio
  function selectSpace (element, spaceData, levelName) {
    // Deseleccionar todos los espacios primero
    document.querySelectorAll('.parking-space').forEach(s => {
      s.classList.remove('selected')
    })

    // Seleccionar el espacio clickeado
    element.classList.add('selected')
    selectedSpace = spaceData
    currentLevel = levelName

    // Actualizar detalles del espacio
    document.getElementById('selected-space').textContent = spaceData.id
    document.getElementById('space-status').textContent =
        spaceData.status === 'available' ? 'Disponible' : spaceData.status === 'occupied' ? 'Ocupado' : 'Reservado'

    // Actualizar otros detalles
    const spaceDetails = document.querySelectorAll('.space-info div')
    spaceDetails[0].textContent = spaceData.id
    spaceDetails[1].textContent = spaceData.status === 'available' ? 'Disponible' : spaceData.status === 'occupied' ? 'Ocupado' : 'Reservado'
    spaceDetails[2].textContent = spaceData.distance + ' metros'
    spaceDetails[3].textContent = spaceData.size

    // Cambiar color según estado
    const statusElement = document.getElementById('space-status')
    if (spaceData.status === 'available') {
      statusElement.style.color = '#2e7d32'
    } else if (spaceData.status === 'occupied') {
      statusElement.style.color = '#c62828'
    } else {
      statusElement.style.color = '#ef6c00'
    }
  }

  // Función para actualizar estadísticas del centro comercial
  function updateMallStats (mall) {
    if (!mall) return

    document.querySelector('.mall-logo').textContent = mall.name.substring(0, 2)
    document.querySelector('.mall-details h2').textContent = mall.name
    document.querySelector('.mall-details p').textContent = mall.address

    // Actualizar estadísticas
    document.querySelectorAll('.stat-value')[0].textContent = mall.stats.availableSpaces
    document.querySelectorAll('.stat-value')[1].textContent = mall.stats.avgSearchTime + ' min'
    document.querySelectorAll('.stat-value')[2].textContent = mall.stats.occupancyRate + '%'
    document.querySelectorAll('.stat-value')[3].textContent = mall.stats.activeReservations

    // Actualizar barra de progreso
    const availablePercent = (mall.stats.availableSpaces / mall.stats.totalSpaces) * 100
    document.querySelector('.progress').style.width = availablePercent + '%'
  }

  // Función para mostrar el carrusel de pago
  function showPaymentCarousel () {
    if (!selectedSpace) {
      // eslint-disable-next-line no-undef
      alert('Por favor selecciona un espacio primero')
      return
    }

    if (selectedSpace.status !== 'available') {
      // eslint-disable-next-line no-undef
      alert('Este espacio no está disponible para reservar')
      return
    }

    // Actualizar información en el resumen
    document.getElementById('summary-mall').textContent = currentMall.name
    document.getElementById('summary-level').textContent = currentLevel
    document.getElementById('summary-space').textContent = selectedSpace.id

    // Reiniciar el carrusel
    currentStep = 0
    updateCarousel()
    paymentOverlay.style.display = 'flex'
  }

  // Actualizar la visualización del carrusel
  function updateCarousel () {
    // Actualizar pasos
    steps.forEach((step, index) => {
      step.classList.remove('active', 'completed')
      if (index === currentStep) {
        step.classList.add('active')
      } else if (index < currentStep) {
        step.classList.add('completed')
      }
    })

    // Mostrar página actual
    pages.forEach((page, index) => {
      page.classList.remove('active')
      if (index === currentStep) {
        page.classList.add('active')
      }
    })

    // Actualizar botones
    prevBtn.style.display = currentStep === 0 ? 'none' : 'block'

    if (currentStep === pages.length - 1) {
      nextBtn.style.display = 'none'
    } else {
      nextBtn.style.display = 'block'
      nextBtn.textContent = currentStep === pages.length - 2 ? 'Pagar ahora' : 'Continuar'
    }
  }

  // Función para procesar la reserva
  function processReservation () {
    // Crear objeto de reserva
    const reservation = {
      id: Date.now(), // ID único basado en timestamp
      mall: currentMall.name,
      level: currentLevel,
      space: selectedSpace.id,
      date: new Date().toISOString(),
      status: 'active',
      user: 'Usuario Demo', // En una app real sería el usuario autenticado
      transactionId: 'TXN-' + Math.floor(100000 + Math.random() * 900000)
    }

    // Actualizar estado del espacio
    const level = currentMall.levels.find(l => l.name === currentLevel)
    const space = level.spaces.find(s => s.id === selectedSpace.id)
    space.status = 'reserved'
    currentMall.stats.availableSpaces--
    currentMall.stats.occupancyRate = Math.round(((currentMall.stats.totalSpaces - currentMall.stats.availableSpaces) / currentMall.stats.totalSpaces) * 100)
    currentMall.stats.activeReservations++

    // Agregar a historial de reservas
    appData.reservations.push(reservation)

    // Guardar cambios
    saveAppData(appData)

    // Actualizar UI
    document.querySelector('.parking-space.selected').classList.remove('available')
    document.querySelector('.parking-space.selected').classList.add('reserved')
    updateMallStats(currentMall)

    // Mostrar ID de transacción
    document.getElementById('transaction-id').textContent = reservation.transactionId

    return reservation
  }

  // Configurar eventos
  document.getElementById('mall-select').addEventListener('change', generateParkingSpaces)
  document.querySelector('.btn-primary').addEventListener('click', showPaymentCarousel)

  // Configurar acordeón para niveles
  document.querySelectorAll('.level-header').forEach(header => {
    header.addEventListener('click', function () {
      const card = this.parentElement
      const isActive = card.classList.contains('active')

      // Cerrar todas las tarjetas
      document.querySelectorAll('.level-card').forEach(c => {
        c.classList.remove('active')
      })

      // Abrir esta tarjeta si no estaba activa
      if (!isActive) {
        card.classList.add('active')
      }
    })
  })

  // Eventos del carrusel de pago
  closePayment.addEventListener('click', function () {
    paymentOverlay.style.display = 'none'
  })

  prevBtn.addEventListener('click', function () {
    if (currentStep > 0) {
      currentStep--
      updateCarousel()
    }
  })

  nextBtn.addEventListener('click', function () {
    if (currentStep < pages.length - 1) {
      currentStep++

      // Si estamos en el paso final, procesar el pago
      if (currentStep === pages.length - 1) {
        processReservation()
      }

      updateCarousel()
    }
  })

  finishBtn.addEventListener('click', function () {
    paymentOverlay.style.display = 'none'
    // Redirigir a página de historial
    window.location.href = 'reservationsuser'
  })

  // Seleccionar método de pago
  paymentMethods.forEach(method => {
    method.addEventListener('click', function () {
    // Deseleccionar todos
      paymentMethods.forEach(m => m.classList.remove('selected'))

      // Seleccionar este
      this.classList.add('selected')
      selectedMethod = this.dataset.method

      // Mostrar formulario correspondiente
      document.getElementById('card-form').style.display =
                selectedMethod === 'card' ? 'grid' : 'none'
      document.getElementById('paypal-form').style.display =
                selectedMethod === 'paypal' ? 'block' : 'none'
    })
  })

  // Generar espacios iniciales
  generateParkingSpaces()
})
