let expression = "";

function press(value) {
    expression += value;
    document.getElementById("output").innerText = expression;
}

function calculate() {
    try {
        expression = eval(expression).toString();
        document.getElementById("output").innerText = expression;
    } catch (error) {
        document.getElementById("output").innerText = "Error";
        expression = "";
    }
}