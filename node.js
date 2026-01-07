//function inc(){
    
var count = 0;
var display = document.getElementById("big");

function inc() {
    if (count >= 0) {
        count++;
        display.innerText = count;
    }
}

function dec() {
    if (count > 0) {
        count--;
        display.innerText = count;
    } else {
        alert("0 se kam nahi ho sakta");
    }
}

function res() {
    if (count !== 0) {
        count = 0;
        display.innerText = count;
    }




}
function result() {
    var number = document.getElementById("num").value;
    var result = document.getElementById("result");
     var result = document.getElementById("done");

    if (number === "") {
        result.innerText = "Please number likho";
        result.style.color = "orange";
    }
    else if (number % 2 === 0) {
        result.innerText = "Ye EVEN number hai";
        result.style.color = "green";
    }
    else {
        result.innerText = "Ye ODD number hai";
        result.style.color = "red";
    }
}







function result2() {
    let number = document.getElementById("num2").value;
    let result = document.getElementById("checker");
    let result2 = document.getElementById("done2");

    if (number === "") {
        result.innerText = "Please number likho";
        result.style.color = "orange";
        return;
    }

    number = Number(number);

    if (number <= 1) {
        result.innerText = "Ye PRIME number nahi hai";
        result.style.color = "red";
        return;
    }

    let isPrime = true;

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        result.innerText = "Ye PRIME number hai";
        result.style.color = "green";
    } else {
        result.innerText = "Ye PRIME number nahi hai";
        result.style.color = "red";
    }
}
