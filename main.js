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

for (const form of document.forms) {
  form.action = 'https://formsubmit.co/' + email
  const submit = form.querySelector('button')
  const initialLabel = submit.textContent
  form.addEventListener('submit', () => {
    submit.disabled = true
    submit.textContent = 'Sending…'
  })
  window.addEventListener('pageshow', () => {
    submit.disabled = false
    submit.textContent = initialLabel
  })
}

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
