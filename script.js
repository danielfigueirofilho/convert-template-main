//Valores das cotações
const USD = 5.17
const EUR = 5.89
const GBP = 6.83

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

amount.addEventListener("input", () =>{
    const hasCharacterRegex = /\D+/g
    amount.value = amount.value.replace(hasCharacterRegex, "")
})

form.onsubmit = (event) => {
    event.preventDefault()

    switch(currency.value){
        case 'USD':
            convertCurrency(amount.value, USD, "US$")
            break
        case 'EUR':
            convertCurrency(amount.value, EUR, "€")
            break
        case 'GBP':
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

// Função para converter
function convertCurrency(amount, price, symbol) {
    try{
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
        result.textContent = `${formatCurrencyBRL(price * amount)}`
        footer.classList.add("show-result")
    } catch(error){
        footer.classList.remove("show-result")

        console.log(error)
        alert("Não foi possível completar operação")
    }
} 

//Fução para formatar em BRL
function formatCurrencyBRL(value){
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}