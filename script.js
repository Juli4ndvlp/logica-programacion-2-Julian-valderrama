const boton = document.getElementById("boton-calcular");
const resultadoFahrenheit = document.getElementById("resultado-farin");
const resultadoKelvin = document.getElementById("resultado-kelvin");



boton.addEventListener("click", function() {
    const celsiusInput = document.getElementById("celsius");
    const celsiusValue = celsiusInput.value.trim();
    const celsius = parseFloat(celsiusValue);

    if (celsiusValue === "" || Number.isNaN(celsius)) { // el nan valida que el valor sea tipo number y devuelve un booleano
        alert("Error, debe ser un numero.");
        resultadoFahrenheit.textContent = "0"; // si el valor es incorrecto lo setea en 0 de nuevo
        resultadoKelvin.textContent = "0";
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;
    resultadoFahrenheit.textContent = fahrenheit.toFixed(1);
    resultadoKelvin.textContent = kelvin.toFixed(2);
});



