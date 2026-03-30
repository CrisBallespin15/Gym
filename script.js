const contadores = document.querySelectorAll('.contador')

contadores.forEach(contador => {
  const target = parseInt(contador.getAttribute('data-target'))
  let numero = 0
  
  const intervalo = setInterval(() => {
    numero += 5
    contador.innerHTML = numero + '+'
    
    if(numero >= target) {
      contador.innerHTML = target + '+'
      clearInterval(intervalo)
    }
  }, 20)
})


const elementosOcultos = document.querySelectorAll('.servicios-card, .plan-card, .stat-card')

elementosOcultos.forEach(elemento => {
  elemento.classList.add('oculto')
})

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  })
}, { threshold: 0.1 })

elementosOcultos.forEach(elemento => {
  observer.observe(elemento)
})

const form = document.querySelector('.contacto-form')

form.addEventListener('submit', (e) => {
  e.preventDefault()
  
  const nombre = document.querySelector('#nombre')
  const email = document.querySelector('#email')
  const mensaje = document.querySelector('#mensaje')
  let valido = true

  document.querySelectorAll('.mensaje-error').forEach(m => m.remove())
  document.querySelectorAll('.input-error').forEach(i => i.classList.remove('input-error'))

  if(nombre.value.trim() === '') {
    mostrarError(nombre, 'El nombre es obligatorio')
    valido = false
  }

  if(!email.value.includes('@')) {
    mostrarError(email, 'El email no es válido')
    valido = false
  }

  if(mensaje.value.trim() === '') {
    mostrarError(mensaje, 'El mensaje es obligatorio')
    valido = false
  }

  if(valido) {
    form.innerHTML = '<p class="mensaje-exito">✅ ¡Mensaje enviado! Nos contactaremos pronto.</p>'
  }
})

function mostrarError(input, texto) {
  input.classList.add('input-error')
  const error = document.createElement('p')
  error.classList.add('mensaje-error')
  error.textContent = texto
  input.after(error)
}


const botonesPlanes = document.querySelectorAll('.plan-card .btn-primary')

botonesPlanes.forEach(boton => {
  boton.addEventListener('click', () => {
    const plan = boton.getAttribute('data-plan')
    
    document.querySelector('#plan-seleccionado').value = plan
    document.querySelector('#plan-elegido').textContent = '✅ Seleccionaste: ' + plan
  })
})