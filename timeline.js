// Fill in the empty entries in order. Copy a row to add another milestone.
// For a photo, place it in assets and use a path such as "assets/my-photo.webp".
const milestones = [
  { year: '', title: '', location: '', story: '', photo: '' },
  { year: '', title: '', location: '', story: '', photo: '' },
  { year: '', title: '', location: '', story: '', photo: '' },
  {
    year: 'Today',
    title: 'Studying how businesses grow',
    story: 'I’m looking at what happens after a company finds its first customers. Who comes back, what do they pay for, and how much does it cost to serve them well?'
  },
  {
    year: 'Next',
    title: 'Building a useful tool',
    story: 'I’d like to work with a small team on one task they repeat every week, then build a piece of software that gives them some of that time back.'
  },
  {
    year: 'Long term',
    title: 'Backing other founders',
    story: 'One day I’d like to invest in founders and be someone they can call when a difficult decision comes up. I want to earn that trust through experience running a business myself.'
  }
]

const timeline = document.querySelector('.timeline')
for (const entry of milestones) {
  if (!entry.title) continue
  const item = document.createElement('li')
  const date = document.createElement('strong')
  date.textContent = entry.year
  const details = document.createElement('div')
  for (const [tag, value] of [['h3', entry.title], ['small', entry.location], ['p', entry.story]]) {
    if (!value) continue
    const element = document.createElement(tag)
    element.textContent = value
    details.append(element)
  }
  item.append(date, details)
  if (entry.photo) {
    const image = document.createElement('img')
    image.src = entry.photo
    image.alt = entry.title
    image.loading = 'lazy'
    item.append(image)
  }
  timeline.append(item)
}
