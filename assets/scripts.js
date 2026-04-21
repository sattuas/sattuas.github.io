const buttonReadMore = document.getElementById('readmore');

buttonReadMore.addEventListener('click', readMore);

function readMore() {
    let texts = document.querySelectorAll('.project-text p');
    console.log(texts);

    if (buttonReadMore.textContent.includes("mais")) {
        buttonReadMore.textContent = "Ler menos...";

        texts.forEach(p => {
        console.log(p)
        p.classList.remove('hidden');
        p.classList.add('block');
        });
    } else {
        buttonReadMore.textContent = "Ler mais...";
        
        texts.forEach(p => {
        console.log(p)
        p.classList.remove('block');
        p.classList.add('hidden');
        });

    }
}