function f1() {
    let a = parseInt(document.getElementById("inp1").value)
    let b = parseInt(document.getElementById("inp2").value)
    let c = document.getElementById("sel1").value;

    let result1;
    if (a >= 100) {
        result1 = 50;
    } else if (a >= 80) {
        result1 = 30;
    } else {
        result1 = 0;
    }

    let result2;
    if (b < 1) { // сначала проверяем меньше 1
        result2 = 20;
    } else if (b <= 2) {
        result2 = 10;
    } else {
        result2 = 0; 
    }

    let result3 = 0;
    if (c === "yes") {
        result3 = 20;
    }
    // если "no", оставляем 0

    let sum1 = result1 + result2 + result3;
    document.getElementById("res1").innerHTML = sum1;
}