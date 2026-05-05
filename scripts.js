/*

Passo a passo para execução do Projeto

[x] Criar a funcão do botão com onClick
[x] Fazer com que quando clicar no botão sortear, pegar o núero do primeiro e segundo input.
[x] Fazer com que o número sorteado, seja mostrado na tela. 

min = Math.ceil(min) --> Arredonda os números para cima
max = Math.floor(max) --> Arredonda os números para baixo
Math.floor(Math.random() * (max - min) + min);



*/ 

function generateNumber() {

    const min = Math.ceil(document.querySelector(".min").value)
    const max = Math.floor(document.querySelector(".max").value)
    const result = Math.floor(Math.random() * (max - min) + min);

    alert(result)

    
}