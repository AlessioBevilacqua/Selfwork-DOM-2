let titolo = document.querySelector('#titolo');
let articolo = document.querySelector('#articolo');
let bottone = document.querySelector('#bottone');
let contenitore = document.querySelector('#container-articoli');

console.dir(titolo);

bottone.addEventListener('click', () => {
    let date = new Date();
    let formatDate = date.toLocaleDateString();
    if(titolo.value == '' && articolo.value == '') {
        alert('Devi compilare tutti i campi!');
    } else {
        let div = document.createElement('div');
        div.innerHTML = `<h2>${titolo.value}</h2> <p>${articolo.value}</p> <p>Pubblicato il: ${formatDate}</p>`;
        contenitore.appendChild(div);
    }
    titolo.value = '';
    articolo.value = '';
});
