const convertButton = document.querySelector(".convert-button")

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")
    const currencySelect = document.querySelector(".currency-select-value-conveted")

     console.log(currencySelect.value)
    const dolarToday = 5.33
    const euroToday = 6.2
    const libraToday = 7.2
    const ieneToday = 0.036



    if (currencySelect.value == "dolar"){
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value == "euro"){
         currencyValueConverted.innerHTML = new Intl.NumberFormat("en-UK", {
        style: "currency",
        currency: "EUR"
    }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value == "libra"){
        
    }

    if (currencySelect.value == "iene"){
        
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)
    
    

}


convertButton.addEventListener("click", convertValues)
