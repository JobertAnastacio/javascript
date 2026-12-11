var list = []
var fim = document.querySelector('div#resultado')
function analise(){
    var num = Number(document.querySelector('input#numero').value)
    var mostrador = document.querySelector('select#res')
    if (num == ''){
    window.alert('[ERRO] Digite um valor pra continuar')
    }
    else if(num < 1 || num > 100){
        window.alert('Digite um numero entre 1 e 100')
    }
    else if (list.indexOf(num) != -1){
            window.alert('Digite um valor Diferente')
        }else{
            var item = document.createElement('option')
            item.text = `Valor ${num} Adicionado`
            mostrador.appendChild(item)
            list.push(num)
            fim.innerHTML = ''
        }
}


function finalizar(){
    if (list.length == 0){
        window.alert('Adicione valores para continuar')
    }else{
        var maiorv = list[0]
        var menorv = list[0]
        var total = 0
        for(let pos in list){
            total += list[pos]
            if (list[pos] > maiorv){
                maiorv = list[pos]
            }
            if (list[pos] < menorv){
                menorv = list[pos]
            }
        }
        fim.innerHTML = ''
        fim.innerHTML += `Ao todo temos ${list.length} numeros<br>`
        fim.innerHTML += `O maior valor informado foi ${maiorv}<br>`
        fim.innerHTML += `O menor valor informado foi ${menorv}<br>`
        fim.innerHTML += `A soma de todos os valores foi ${total}<br>`
        fim.innerHTML += `A média dos valores foi ${total/list.length}<br>`
        }
    
}