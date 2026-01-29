

const handleBtnClick = (event, btnVal)=>{
    event.preventDefault();
    const display = document.getElementById("display");
    if (display.value=== "0"){
        display.value = btnVal
    }else{
        display.value = display.value + btnVal
    }
};

const clearAll =(event) => {
    event.preventDefault();
    display.value = "0";
}
const handleOperator = (event, operator) => {
    event.preventDefault();
    display.value += operator;
}
const handleEqual = (event) => {
    event.preventDefault();
    const display = document.getElementById("display");

    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
};
const toggleSign = (event) => {
    event.preventDefault();
    const display = document.getElementById("display");

    if (display.value !== "0") {
        display.value = String(Number(display.value) * -1);
    }
};

const handlePercent = (event) => {
    event.preventDefault();
    const display = document.getElementById("display");

    display.value = String(Number(display.value) / 100);
};
const text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
document.getElementById("demo").innerHTML = text.length;
// console.log(window)

// const calculator = document.querySelector("body");

// const keyEventCb = (e)=>{
//     console.log(e);
// }

// calculator.addEventListener("keyup", keyEventCb);


// calculator.removeEventListener("keyup", keyEventCb);
