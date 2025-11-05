const drinks=[
    {
        name:"Mojito",
        description:"A refreshing mix of mint,lime and soda water.",
        price:450,
        image:
        "https://i.pinimg.com/736x/32/17/a9/3217a9d3c7b7aec9fbf5bc3c0785c0a4.jpg"  
    },
    {
        name:"Pina Colada",
        description:"Coconut milk,pineapple juice,and white rum.",
        price:550,
        image:
        "https://i.pinimg.com/1200x/0a/47/7c/0a477ced6870d40c302c98aa4bbe877d.jpg"
    },
    {
        name:"Iced Coffee",
        description:"Chilled coffee with milk and ice cubes",
        price:300,
        image:
        "https://i.pinimg.com/736x/d2/02/74/d20274a296a0308d5d49913f730e614a.jpg"
    },
    {
       name:"Orange Juice",
       description:"Freshly squeezed orange juice full of vitamin C.",
       price:250,
       image:
       "https://i.pinimg.com/736x/d1/74/9b/d1749b142061654ad2d205efdd609be8.jpg"
    },
    {
        name:"Strawberry Smoothie",
        description:"A blend of fresh strawberries and youghurt",
        price:400,
        image:
       "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=60"
    }   
];
const drinkList=
document.getElementById("drinkList");
const searchInput=
document.getElementById("searchInput");
const toggleModeButton=
document.getElementById("toggleMode");
const cartButton=
document.getElementById("cartButton");
const cartModal=
document.getElementById("cartModal");
const closeCart=
document.getElementById("closeCart");
const cartItems=
document.getElementById("cartItems");
const totalPrice=
document.getElementById("totalPrice");
const checkoutButton=
document.getElementById("checkoutButton");
const cartCount=
document.getElementById("cartCount")

let darkMode=false
let cart=[]

function displayDrinks(filteredDrinks) {
   drinkList.innerHTML="";
   filteredDrinks.forEach(drink=> {
   const card=document.createElement("div")
   card.classList.add("card")
   card.innerHTML = `
     <div class="card-inner">
       <img src="${drink.image}" alt="${drink.name}" />
       <div class="card-content">
         <h3>${drink.name}</h3>
         <p>${drink.description}</p>
         <div class="price">Ksh${drink.price}</div>
         <button class="add-button">Add to Cart</button>
     </div>
   `;
   const addButton =card.querySelector(".add-button");
   addButton.addEventListener("click", ()=>addToCart(drink))
    drinkList.appendChild(card);

}); 
}

searchInput.addEventListener("keyup",(e)=>{
    const searchValue =e.target.value.toLowerCase();
    const filtered= drinks.filter(drink=>drink.name.toLowerCase().includes(searchValue));
    displayDrinks(filtered); 
});
function addToCart(drink) {
    cart.push(drink);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.textContent = `${item.name} - Ksh ${item.price}`;
        
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.style.marginLeft = "10px";
        removeButton.style.cursor = "pointer";
        removeButton.onclick = () => removeFromCart(index);
        
        li.appendChild(removeButton);
        cartItems.appendChild(li);
    });

    totalPrice.textContent = `Total: Ksh ${total}`;
    cartCount.textContent = cart.length;
}

function removeFromCart(index){
    cart.splice(index,1);
    updateCart()
}
checkoutButton.addEventListener("click",()=>{
    if(cart.length===0){
        alert("Your cart is empty");
    }else{
        alert("Thank you for your order!");
        cart =[];
    updateCart();
    cartModal.style.display="none";
    }
});
toggleModeButton.addEventListener("click",()=>{
    darkMode=!darkMode;
    document.body.classList.toggle("darkmode",darkMode);
    toggleModeButton.textContent=darkMode?"Light Mode":"Dark Mode";
});
cartButton.addEventListener("click",()=>
(cartModal.style.display="block"));
closeCart.addEventListener("click",()=>
(cartModal.style.display="none"));
window.addEventListener("click",(e)=>{
    if(e.target===cartModal)cartModal.style.display="none";
});