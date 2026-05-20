const list = document.querySelector('.list')
const btn = document.querySelector('.btn')

let curentPage = 1
const limit = 9

function getImgAPI(curentPage) {
    return fetch(`https://pixabay.com/api/?key=55914722-15bc7f8b19294807aa7335c95&q&image_type=photo&page=${curentPage}&per_page=${limit}`)
        .then(res => res.json())
}



function createImg(arr) {
    const img = arr.map(({ largeImageURL, tags }) => {
        return `<img src="${largeImageURL}" alt="${tags}">`
    }).join('')
    list.insertAdjacentHTML('beforeend',img)
}

btn.addEventListener('click',() => {
    curentPage++

    getImgAPI(curentPage).then(res => {
         if(curentPage * limit >= res.totalHits){
            btn.style.disablet = false 
            return
         }
        createImg(res.hits)
    })
})



getImgAPI(curentPage).then(res => createImg(res.hits))