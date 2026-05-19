// ANIMAÇÃO AO ROLAR

const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', revealSections);

function revealSections() {

    const windowHeight = window.innerHeight;

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
            section.classList.add('active');
        }

    });

}

revealSections();


// CONTADORES ANIMADOS

const counters = document.querySelectorAll('.counter, .number');

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute('data-target');

        const current = +counter.innerText;

        const increment = target / 80;

        if (current < target) {

            counter.innerText = `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 30);

        } else {

            counter.innerText = target + '+';

        }

    }

    updateCounter();

});


// BOTÕES

const buttons = document.querySelectorAll('button');

buttons.forEach(button => {

    button.addEventListener('mouseenter', () => {

        button.style.transform = 'scale(1.05)';

    });

    button.addEventListener('mouseleave', () => {

        button.style.transform = 'scale(1)';

    });

});


// EFEITO PARALLAX

window.addEventListener('scroll', () => {

    const scrolled = window.scrollY;

    document.querySelector('.hero').style.backgroundPositionY =
        -(scrolled * 0.2) + 'px';

});