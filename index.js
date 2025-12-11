import { menuArray } from './data.js'
const arrayIds = []
const clientOrder = document.getElementById('client-order')
const cardForm = document.getElementById('card-form')

document.addEventListener("click", function(e){
    if (e.target.dataset.addOrder){
         handleAddOrder(e.target.dataset.addOrder) 
    }else if (e.target.dataset.btnRmv){
        handleRmoveOrder(e.target.dataset.btnRmv)
    }else if(e.target.id === 'btn'){
        handleCompleteOrder(e.target)
    }
    
})

cardForm.addEventListener('submit', function(e){
    e.preventDefault()
    const cardFormData = new FormData(cardForm)
    document.getElementById('hidden').innerHTML = `<p class="answer">Thanks, ${cardFormData.get("name")}! Your order is on its way!</p>`
    document.getElementById('card').style.display = 'none'
})


function handleCompleteOrder(){
    document.getElementById('card').style.display = 'block'

}


 function handleRmoveOrder(orderId){
    const index = arrayIds.findIndex(function(id){
        return id === Number(orderId)
    })
    arrayIds.splice(index,1)
    renderSelectedOrders()
    if (arrayIds.length===0){
        document.getElementById('hidden').classList.add('hidden')
    }
 }

function renderSelectedOrders(){

    const arrayOrder= arrayIds.map(function(idSpec){
        return menuArray.filter(function(order){
            return order.id === idSpec
        })[0]
    })
     



    const stringHtml = arrayOrder.map(function(order){
            return  `
        <div class="order-client">
            <div class="order-details">
                <h4 class="title">${order.name}</h4>
                <button class="rmv-btn" data-btn-rmv = "${order.id}">remove</button>
            </div>
            <p class="price">$${order.price}</p>
        </div>
    `
        }).join('')

       console.log(stringHtml)

     clientOrder.innerHTML=stringHtml
        
        document.getElementById('total').innerHTML = `
        <p class="total-price">Total Price:</p>
        <p class="price">$${arrayOrder.reduce(function(total, currentOrder){
            return total + currentOrder.price


        }, 0)}</p>
        
        
        `
    
    
      
 
 }

    

 function handleAddOrder(orderId){
    if (!arrayIds.includes(Number(orderId))){
        arrayIds.push(Number(orderId))
    }
    
    renderSelectedOrders()
    document.getElementById('hidden').classList.remove('hidden')
    
   
 }

    

function getFeedHtml(){
    return menuArray.map(menuOrder=> `
        <div class="order">
        <div class="inner-order">
          <p class="emoji">${menuOrder.emoji}</p>
          <div class="details">
            <h4 class="title">${menuOrder.name}</h4>
            <p class="ingredients">${menuOrder.ingredients.join(', ')}</p>
            <p class="price">$${menuOrder.price}</p>
          </div>
        </div>
        <div class="plus"><i class="fa-regular fa-plus" data-add-order = "${menuOrder.id}"></i></div>
      </div>
        `).join('')
}

function render(){
    document.getElementById('menu').innerHTML = getFeedHtml()
}
render()