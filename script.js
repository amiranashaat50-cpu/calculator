let display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0, -1);
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}
function percentage(){
    display.value=display.value/100;
}
let openBracket = true;

function addBracket() {
    if (openBracket) {
        display.value += "(";
    } else {
        display.value += ")";
    }
    openBracket = !openBracket;
}
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (!isNaN(key) || key === "." || key === "+" ||
        key === "-" || key === "*" || key === "/") {
        appendValue(key);
    }
    else if (key === "Enter") {
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});