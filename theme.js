// Read before the stylesheet loads so navigation never flashes the default palette.
const themeKey = 'chu-theme'
const root = document.documentElement
function restoreTheme() {
  try {
    root.dataset.theme = localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light'
  } catch {
    root.dataset.theme ??= 'light'
  }
  syncThemeControls()
}
function syncThemeControls() {
  const light = root.dataset.theme === 'light'
  document.querySelector('meta[name="theme-color"]').content = light ? '#f6f5f1' : '#090a0d'
  document.querySelector('.theme')?.setAttribute('aria-checked', String(light))
}
restoreTheme()
window.addEventListener('pageshow', restoreTheme)
window.addEventListener('storage', restoreTheme)

document.addEventListener('DOMContentLoaded', () => {
  syncThemeControls()
  const button = document.querySelector('.theme')
  let timer
  button.onclick = () => {
    root.classList.add('changing')
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(themeKey, root.dataset.theme)
    } catch {
      // The page can still change theme when storage is unavailable.
    }
    syncThemeControls()
    clearTimeout(timer)
    timer = setTimeout(() => root.classList.remove('changing'), 620)
  }
})
