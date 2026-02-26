// Mobile menu
const menuToggle = document.querySelector('.menu-toggle')
const navLinks = document.querySelector('.nav-links')

if (menuToggle && navLinks) {
	menuToggle.addEventListener('click', () => {
		const isOpen = navLinks.classList.toggle('is-open')
		menuToggle.setAttribute('aria-expanded', String(isOpen))
	})
	navLinks.querySelectorAll('a').forEach(link => {
		link.addEventListener('click', () => {
			navLinks.classList.remove('is-open')
			menuToggle.setAttribute('aria-expanded', 'false')
		})
	})
}

// FAQ icon toggle
document.querySelectorAll('.faq-item').forEach(item => {
	item.addEventListener('toggle', () => {
		const icon = item.querySelector('.faq-icon')
		if (icon) icon.textContent = item.open ? '−' : '+'
	})
})

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal')
revealItems.forEach(item => {
	const delay = item.dataset.delay
	if (delay) item.style.setProperty('--reveal-delay', delay)
})

if ('IntersectionObserver' in window) {
	const obs = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach(entry => {
				if (!entry.isIntersecting) return
				entry.target.classList.add('is-visible')
				observer.unobserve(entry.target)
			})
		},
		{ threshold: 0.1 },
	)
	revealItems.forEach(item => obs.observe(item))
} else {
	revealItems.forEach(item => item.classList.add('is-visible'))
}
