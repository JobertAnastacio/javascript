function tabuada(){
    let numero = Number(document.querySelector('input#numero').value)
    let resposta = document.querySelector('select#res')
    resposta.innerHTML = '<br>'
    if(numero == ''){
        window.alert ('[Erro] Digite algum numero')
    }
    else{
        let c = 1
        while(c <= 10){
            let item = document.createElement('option')
            item.text = `${numero} x ${c} = ${numero*c} `
            item.value = `tab${c}`
            resposta.appendChild(item)
            c ++
        }
    }
}