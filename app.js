const increaseButtonE1 = document.querySelector(".counter_button--increase");
const decreaseButtonE1 = document.querySelector(".counter_button--decrease");
const resetButtonE1 = document.querySelector(".counter_reset-button");
const counter_valueE1  = document.querySelector(".counter_value");
const limitMessage  = document.querySelector(".counter_limit-message");


function updateCounter(newValue){
    if(newValue > 5) newValue = 5;
    if(newValue < -5) newValue = -5;
    counter_valueE1.textContent = newValue;


    if(newValue === 5){
        limitMessage.textContent = "LIMIT! BUY PRO FOR >5";
    } else if(newValue === -5){
        limitMessage.textContent = "LIMIT! Cannot go below -5";
    } else {
        limitMessage.textContent = "";
    }
}


increaseButtonE1.addEventListener('click', function(){
    let currentValue = +counter_valueE1.textContent;
    updateCounter(currentValue + 1);
});



decreaseButtonE1.addEventListener('click', function(){
    let currentValue = +counter_valueE1.textContent;
    updateCounter(currentValue - 1);
});



resetButtonE1.addEventListener('click', function(){
    updateCounter(0);
});




document.addEventListener('keydown', function(e){
    let currentValue = +counter_valueE1.textContent;
    if(e.key === "ArrowUp" || e.key === "ArrowRight"){
        updateCounter(currentValue + 1);
    }
    else if(e.key === "ArrowDown" || e.key === "ArrowLeft"){
        updateCounter(currentValue - 1);
    }
});












