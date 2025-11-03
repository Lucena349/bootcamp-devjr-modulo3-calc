function calc(op){
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    
    switch(op){
        case '+': output = num1 + num2; break
        case "-": output = num1 - num2; break
        case "*": output = num1 * num2; break
        case "/": output = num1 / num2; break
        case "0": output = 0.0; break
    }

    document.getElementById("output").value = output;

    var newHistorico = "<div>"+ num1 + " " + op + " " + num2 + " " + "=" + " "+ output + "</div>"

    var historico = document.getElementById("historico");

    historico.innerHTML = newHistorico + historico.innerHTML;

    if (historico.children.length > 10){
        historico.removeChild(historico.childNodes[10]);
    }

}
