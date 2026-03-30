const navMenu = document.getElementById('nav-menu')
const navToggle = document.getElementById('nav-toggle')
const navClose = document.getElementById('nav-close')
const navLinks = document.querySelectorAll('.nav__link')
const sections = document.querySelectorAll('section[id]')
const header = document.getElementById('header')
const scrollUp = document.getElementById('scroll-up')

if (navToggle && navMenu) navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'))
if (navClose && navMenu) navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'))
navLinks.forEach(link => link.addEventListener('click', () => navMenu && navMenu.classList.remove('show-menu')))

const updateActiveLink = () => {
  const scrollY = window.scrollY
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 120
    const sectionId = section.getAttribute('id')
    const link = document.querySelector(`.nav__menu a[href="#${sectionId}"]`)
    if (!link) return
    link.classList.toggle('active-link', scrollY > sectionTop && scrollY <= sectionTop + sectionHeight)
  })
}

const updateHeader = () => header && header.classList.toggle('blur-header', window.scrollY >= 50)
const updateScrollUp = () => scrollUp && scrollUp.classList.toggle('show-scroll', window.scrollY >= 350)

window.addEventListener('scroll', () => {
  updateActiveLink()
  updateHeader()
  updateScrollUp()
})

document.querySelector('.contact__form')?.addEventListener('submit', event => event.preventDefault())
updateActiveLink()
updateHeader()
updateScrollUp()
