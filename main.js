const menu = document.querySelector('.toggle')
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})
for (const group of document.querySelectorAll('.socials, .networks')) {
  const detailed = group.classList.contains('networks')
  for (const [name, url] of Object.entries(profiles)) {
    const link = document.createElement('a')
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener'
    link.setAttribute('aria-label', name)
    link.title = name
    const file = {LinkedIn:'linkedin-in', X:'x-twitter'}[name] || name.toLowerCase()
    link.innerHTML = '<img alt="" src="assets/' + file + '.svg">'
    if (detailed) link.innerHTML += name + '<span class="arrow">→</span>'
    group.append(link)
  }
}
for (const link of document.querySelectorAll('.email')) {
  link.href = 'mailto:' + email
  link.textContent = email
}
for (const link of document.querySelectorAll('[data-discord]')) link.href = profiles.Discord

// Reveal each item once, leaving initially visible and deep-linked content ready.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('arriving')
      observer.unobserve(entry.target)
    }
  })
  const targets = document.querySelectorAll('.block:not(:has(.workrow,.networks,.timeline)), .story-row, .story-highlights, .timeline li, .title, .workrow, .networks a, .get')
  for (const item of targets) {
    if (item.getBoundingClientRect().top >= innerHeight && !item.matches(':target')) {
      observer.observe(item)
    }
  }
}

// Kit stops propagation when it handles a submission.
window.addEventListener('submit', event => {
  const form = event.target
  if (!form.matches('.formkit-form') || event.defaultPrevented) return
  event.preventDefault()
  const message = document.createElement('li')
  message.textContent = 'The form could not load. Please refresh the page and try again.'
  form.querySelector('[data-element="errors"]').replaceChildren(message)
})

// Kit sends the accepted address before it replaces the form fields.
const newsletter = document.querySelector('.newsletter form')
if (newsletter) {
  const emailInput = newsletter.querySelector('[name="email_address"]')
  let sent = false
  const confirmation = new MutationObserver(() => {
    if (newsletter.querySelector('[data-element="success"]')) {
      sendOnce(emailInput.value)
    }
  })

  function sendOnce(address) {
    if (sent || !address?.trim()) return
    sent = true
    confirmation.disconnect()
    notifyNewsletter(address.trim())
  }

  newsletter.addEventListener('ckjs:submission:complete', event => {
    sendOnce(event.detail?.email_address || emailInput.value)
  })
  confirmation.observe(newsletter, { childList: true, subtree: true })
}

async function notifyNewsletter(address) {
  const body = new URLSearchParams({
    kind: 'newsletter',
    email: address,
    id: crypto.randomUUID()
  })
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbw67c0WObo89Y4sgopeXbxi809fGPefwJ_Wi7USvBJ9xWtqBAuVQ70i9MhERSMV8kFt/exec', {
        method: 'POST', body, keepalive: true, signal: AbortSignal.timeout(30000)
      })
      if (response.ok && (await response.json()).ok === true) return
    } catch {
      // Retry with the same ID in case Google sent the email before timing out.
    }
    if (attempt === 1) await new Promise(resolve => setTimeout(resolve, 1500))
  }
  console.warn('Newsletter notification could not be confirmed.')
}
