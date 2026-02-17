const title = document.querySelector('.title')

// Pisahkan teks per baris
const lines = [
  'in every universe,',
  'in every lifetime,',
  'i would always choose you!'
]


// Styling container
title.style.display = 'flex'
title.style.flexDirection = 'column'
title.style.alignItems = 'center'
title.style.rowGap = '0.0rem'

// Render tiap baris
lines.forEach(line => {
  const lineWrapper = document.createElement('div')
  lineWrapper.style.display = 'flex'
  lineWrapper.style.justifyContent = 'center'
  lineWrapper.style.gap = '0.1  rem'

  line.split('').forEach(char => {
    const span = document.createElement('span')
    span.textContent = char === ' ' ? '\u00A0' : char
    span.style.animationDelay = `${Math.random() * 1}s`
    lineWrapper.appendChild(span)
  })

  title.appendChild(lineWrapper)
})
