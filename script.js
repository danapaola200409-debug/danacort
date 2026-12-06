const body = document.body

const btnTheme = document.querySelector('.fa-moon')
const btnHamburger = document.querySelector('.fa-bars')

// Apply exactly one theme: swap the body class and the moon/sun icon together.
const applyTheme = (theme) => {
  const dark = theme === 'dark'
  body.classList.toggle('dark', dark)
  body.classList.toggle('light', !dark)
  btnTheme.classList.toggle('fa-sun', dark)
  btnTheme.classList.toggle('fa-moon', !dark)
}

// Only 'light' or 'dark' are valid; anything else (e.g. nothing saved yet) means light.
applyTheme(localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light')
localStorage.removeItem('portfolio-btn-theme')

const isDark = () => body.classList.contains('dark')

const toggleTheme = () => {
  const theme = isDark() ? 'light' : 'dark'
  applyTheme(theme)
  localStorage.setItem('portfolio-theme', theme)
}

btnTheme.closest('button').addEventListener('click', toggleTheme)

const displayList = () => {
	const navUl = document.querySelector('.nav__list')

	if (btnHamburger.classList.contains('fa-bars')) {
		btnHamburger.classList.remove('fa-bars')
		btnHamburger.classList.add('fa-times')
		navUl.classList.add('display-nav-list')
	} else {
		btnHamburger.classList.remove('fa-times')
		btnHamburger.classList.add('fa-bars')
		navUl.classList.remove('display-nav-list')
	}
}

btnHamburger.closest('button').addEventListener('click', displayList)

const scrollUp = () => {
	const btnScrollTop = document.querySelector('.scroll-top')

	if (
		body.scrollTop > 500 ||
		document.documentElement.scrollTop > 500
	) {
		btnScrollTop.style.display = 'block'
	} else {
		btnScrollTop.style.display = 'none'
	}
}

document.addEventListener('scroll', scrollUp)

const y2kScrollArt = document.querySelector('.y2k-scroll-art')

const moveY2KArt = () => {
	if (!y2kScrollArt) return

	const scrollOffset = window.scrollY * 0.08
	y2kScrollArt.style.transform = `translateY(${-scrollOffset}px) rotate(-8deg)`
}

document.addEventListener('scroll', moveY2KArt, { passive: true })
moveY2KArt()

const projectTrack = document.querySelector('.portfolio-projects')
const projectScrollButton = document.querySelector('.project-scroll-button')
const projectCards = projectTrack ? [...projectTrack.querySelectorAll('.portfolio-project')] : []
let currentProject = 0

const showNextProject = () => {

	if (!projectTrack || projectCards.length < 2) return

	currentProject = (currentProject + 1) % projectCards.length
	projectCards[currentProject].scrollIntoView({
		behavior: 'smooth',
		block: 'nearest',
		inline: 'start',
	})
}

if (projectScrollButton) {
	projectScrollButton.addEventListener('click', showNextProject)
}

if (projectCards.length > 1) {
	setInterval(showNextProject, 7000)
}
