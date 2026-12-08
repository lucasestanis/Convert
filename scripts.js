//Obtendo os elementos do formulário.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")

//Sempre que tiver evento de INPUT a ARROW FUNCTION acontece. Recebendo somente números.
amount.addEventListener("input", () =>{
    
    const hasCaractersRegex =  /\D+/g
    amount.value = amount.value.replace(hasCaractersRegex, "")

}) 

//Capturando o evento de submit do formulário.
form.onsubmit = (event) =>   {
    event.preventDefault()
    
}


