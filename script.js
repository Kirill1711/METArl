document.addEventListener('DOMContentLoaded', () => {

//burgermenu show/hide
const header = document.querySelector('header');
const burgerblock = document.querySelector('.burger__menu');
const openburger = document.querySelectorAll('.open');
const closeburger = document.querySelector('.close');
const btnburgermenu = document.querySelector('.open-close-burger');



btnburgermenu.addEventListener('click', function() {
    if(header.classList.contains('nopainted') == true ) {
        header.classList.add('painted');
        header.classList.remove('nopainted');
        burgerblock.classList.remove('unactive');
        burgerblock.classList.add('active');
        closeburger.classList.add('active');
        closeburger.classList.remove('unactive');
        for(let elem of openburger) {
            elem.classList.remove('active');
            elem.classList.add('unactive');
        }
    } else {
        header.classList.remove('painted');
        header.classList.add('nopainted');
        burgerblock.classList.add('unactive');
        burgerblock.classList.remove('active');
        closeburger.classList.remove('active');
        closeburger.classList.add('unactive');
        for(let elem of openburger) {
            elem.classList.add('active');
            elem.classList.remove('unactive');
        }
    }
        
});


//story show/hide

const storytitles = document.querySelectorAll('.story__title');
const storyright = document.querySelectorAll('.story__right');

for(let story of storytitles) {
    story.addEventListener('click', function (event) {
        for(let e of storytitles) {
            e.classList.remove('story-active');
        }
        event.preventDefault();
        story.classList.add('story-active');
        for(let el of storyright) {
            if(el.dataset.index !== story.dataset.index) {
                el.classList.remove('active-block');
                el.classList.add('unactive-block');
            }
            if(el.dataset.index == story.dataset.index) {
                el.classList.remove('unactive-block');
                el.classList.add('active-block');
            }
        }
        
    });
}

//questions show/hide

const itemsp = document.querySelectorAll('.questions__item p');
const items = document.querySelectorAll('.questions__item div');

for(let el of items) {
    el.addEventListener('click', function () {
        if(el.classList.contains('close-question') == true) {
           el.classList.remove('close-question');
           for(let e of itemsp) {
            if(e.dataset.index == el.dataset.index) {
                e.classList.remove('active-plus');
                e.classList.add('unactive-plus');
            }
           }
        } else {
            el.classList.add('close-question');
           for(let e of itemsp) {
            if(e.dataset.index == el.dataset.index) {
                e.classList.add('active-plus');
                e.classList.remove('unactive-plus');
            }
           }
        }
    })
}





//animacion show blockes



document.addEventListener('scroll', function () {

    const artists = document.querySelector('.artists__wrapper');
    const roadmaps = document.querySelectorAll('.roadmap__container');
    const roadmapsline = document.querySelectorAll('.roadmap-line');
    const team = document.querySelector('.team__wrapper');

    
    const rectartists = artists.getBoundingClientRect();

    if(rectartists.top <= 400) {
        artists.classList.add('animation__fadeIn');
    }
    if(rectartists.top > 401) {
        artists.classList.remove('animation__fadeIn')
    }


    const rectteam = team.getBoundingClientRect();

    if(rectteam.top <= 600) {
        team.classList.add('animation__fadeIn');
    }
    if(rectteam.top > 601) {
        team.classList.remove('animation__fadeIn')
    }

    
    const rectroad0 = roadmaps[0].getBoundingClientRect();
    if(rectroad0.top <= 400) {
        roadmaps[0].classList.add('animation__fadeIn');
    }
    if(rectroad0.top > 401) {
        roadmaps[0].classList.remove('animation__fadeIn')
    }

    const rectroad1 = roadmaps[1].getBoundingClientRect();
    if(rectroad1.top <= 400) {
        roadmaps[1].classList.add('animation__fadeIn');
        roadmapsline[0].classList.add('animation__fadeIn');
    }
    if(rectroad0.top > 401) {
        roadmaps[1].classList.remove('animation__fadeIn')
        roadmapsline[0].classList.remove('animation__fadeIn');
    }

     const rectroad2 = roadmaps[2].getBoundingClientRect();
    if(rectroad2.top <= 500) {
        roadmaps[2].classList.add('animation__fadeIn');
        roadmapsline[1].classList.add('animation__fadeIn');
    }
    if(rectroad0.top > 401) {
        roadmaps[2].classList.remove('animation__fadeIn')
        roadmapsline[1].classList.remove('animation__fadeIn');
    }

    
})


});