function calculate(type) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let res = "";

    if (isNaN(n1) || isNaN(n2)) {
        res = "Ədəd daxil edin!";
    } else {
        switch(type) {
            case 'plus':
                res = n1 + n2;
                break;
            case 'minus':
                res = n1 - n2;
                break;
            case 'mult':
                res = n1 * n2;
                break;
            case 'divide':
                res = (n2 === 0) ? "0-a bölmək olmaz!" : n1 / n2;
                break;
            default:
                res = "Yanlış əməliyyat!";
        }
    }
    document.getElementById("result").value = res;
}