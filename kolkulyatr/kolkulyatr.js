const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttoms button");
let expression  = "";
function updateDisplay(val){
    expression += val
    display.textContent =expression;
}
function calculate(){
    try{
        // sin cos
        let expr = expression
        .replace(/sin/g, "Math.sin")
        .replace(/cos/g, "Math.cos")
        .replace(/tan/g, "Math.tan")
        .replace(/\^/g, "**");

        let result = eval(expr);
        display.textContent = result;
        expression= result.toString();
    }catch{
        display.textContent= "Xatolik!";
        expression = "";
    }
}

buttons.forEach(button =>{
    button.addEventListener("click", () =>{
        const value= button.textContent;

        if(value ==="C"){
            expression = "";
            display.textContent="0";
        }else if(value === "="){
            calculate();
        }else{
            updateDisplay(value);
        }
    });
});

document.addEventListener("keydown", (e)=>{
    const key = e.key;

    if(/\d|\+|\-|\/|\(|\)|\./.test(key)){
        undateDisplay(key);
    }else if (key === "Enter"){
        calculate();
    }
    else if(key === "Backspace"){
        expression = expression.slice(0, -1);
        display.textContent = expression || "0";
    }
});