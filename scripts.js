//Cotação de moeda do dia.
const USD = 4.87
const EUR = 5.32
const GBP = 6.08
//Obtendo os elementos do formulário.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")


//Sempre que tiver evento de INPUT a ARROW FUNCTION acontece. Recebendo somente números.
amount.addEventListener("input", () => {

    const hasCaractersRegex = /\D+/g
    amount.value = amount.value.replace(hasCaractersRegex, "")

})

//Capturando o evento de submit do formulário.
form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

//  Função para converter a moeda.

function convertCurrency(amount, price, symbol) {
    try {
        // Exibindo a cotação da moeda selecionada.
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

        //Calcula o total.
        let total = amount * price

    
        //Formatar o valor total.
        total = formatCurrencyBRL(total).replace("R$","")

        //Exibir o resultado total.
        result.textContent = `${total} Reais`

        //Aplica a classe que exibe o footer com resultado.
        footer.classList.add("show-result")
    } catch (error) {
        console.log(error)
        //Remove a classe que exibe o footer com resultado.
        footer.classList.remove("show-result")
        alert("Não foi possível converter. Tente novamente mais tarde.")
    }
}

//Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value) {
    // Converte para número para utilizar o tolocalestring para formatar no padrão BRL
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
}


