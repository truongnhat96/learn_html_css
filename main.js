const modal = document.querySelector('.ticket-modal')
const btnClose = modal.querySelector('button.btn-close')
const btnOpenList = document.querySelectorAll('button.btn-buy')

btnClose.onclick = () => modal.classList.remove('open')

btnOpenList.forEach(btnOpen => btnOpen.onclick = () => modal.classList.add('open'))

const sliders = document.querySelectorAll('.slider')

let i = 0
setInterval(() => {
    for (i; i < sliders.length; i++) {
        if (sliders[i].style.display === 'block') {
            sliders[i].style.display = 'none'
            break
        }
    }
    if (i === sliders.length - 1) {
        i = 0
    } else {
        i++
    }
    sliders[i].style.display = 'block'
}, 5000);



const header = document.getElementById('header')
const mobileBar = header.querySelector('.btn-mobile-bar')

const height = header.clientHeight
mobileBar.onclick = () => {
    let isOpen = header.clientHeight === height ? true : false
    header.style.height = isOpen ? 'auto' : `${height}px`
}

const as = header.querySelectorAll('ul#nav li a')

as.forEach(a => {
    a.onclick = e => {
        const isOpen = e.target.nextElementSibling && e.target.nextElementSibling.classList.contains('subnav')
        if (isOpen) {
            e.preventDefault()
        }
        else {
            header.style.height = `${height}px`
        }
    }
})