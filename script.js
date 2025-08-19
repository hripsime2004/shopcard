const  shop = document.querySelector('.shop');
const count = document.querySelector('.count');
const basket = document.querySelector('.basket');
const buy = document.querySelectorAll('.buy');
const price = document.querySelector('.price');

shop.onclick= () =>{
    basket.classList.toggle('open');
    price.classList.toggle('open2');
}

let x = 0;
for(let i = 0; i < buy.length; i++){
    buy[i].onclick = (e) => {
        count.value++
        let target = e.target;
        let parent = target.parentElement;
        let imgProd = parent.children[0].src;
        let prodName = parent.children[1].textContent;
        let priceProde = parent.children[2].textContent;
        basket.innerHTML +=`
        <div>
            <img src="${imgProd}">
            <h2>${prodName}</h2>
            <h3>${priceProde}</h3>
            <button class="del">Delete</button>
        </div>
        `
        const del = document.querySelectorAll('.del');
        for(let i = 0; i < del.length; i++){
            del[i].onclick = () =>{
                count.value--;
                del[i].parentElement.remove();
                x = parseInt(price.value) - parseInt(priceProde);
                price.value = parseInt(price.value) - parseInt(priceProde) + 'դր';
            }
        }
        x += parseInt(priceProde);
        price.value = x + 'դր'
    }
}