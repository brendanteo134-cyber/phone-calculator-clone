const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate() {
    try {
        display.value = Function("return " + display.value)();
    } catch (error) {
        display.value = "Error";
    }
}

const toggleSignButton = document.getElementById('toggleSignButton');

toggleSignButton.addEventListener('click', () => {
    let currentValue = parseFloat(display.value); 
    if (!isNaN(currentValue)) { 
        display.value = currentValue * -1;
    }
});

const percentButton = document.getElementById('percentButton');

percentButton.addEventListener('click', handlePercent);
function handlePercent() {
    const display = document.getElementById('display');
    let currentValue = parseFloat(display.value);

    if (!isNaN(currentValue)) {
        let result = currentValue / 100;
        display.value = result;
}}