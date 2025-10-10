const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select-value-conveted")
const convertSelect = document.querySelector(".select-currency-to-convert")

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



    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-UK", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }

    if (currencySelect.value == "iene") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("ja-JP", {
            style: "currency",
            currency: "JPY"
        }).format(inputCurrencyValue / ieneToday)
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)
}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "dolar") { 
        currencyName.innerHTML = "Dólar Americano"
        currencyImage.src = "./assets/dolar.png"
    }
   
    if (currencySelect.value == "euro") { 
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/result_euro.png"
    }

    if (currencySelect.value == "libra") { 
        currencyName.innerHTML = "Libra"
        currencyImage.src = "./assets/result_libra.png"
    }

    if (currencySelect.value == "iene") { 
        currencyName.innerHTML = "Iene"
        currencyImage.src = "./assets/result_iene.png"
    }

    convertValues()
}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
