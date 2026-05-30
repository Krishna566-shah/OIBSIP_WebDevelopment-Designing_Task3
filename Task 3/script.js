const inputField = document.getElementById('userInput');
    const startDropdown = document.getElementById('startUnit');
    const endDropdown = document.getElementById('endUnit');
    const answerDisplay = document.getElementById('finalAnswer');

    function calculateTemperature() {
      let numberToConvert = parseFloat(inputField.value);
      
      if (isNaN(numberToConvert)) {
        answerDisplay.innerText = "0.00";
        return;
      }

      let from = startDropdown.value;
      let to = endDropdown.value;

      let tempInCelsius = numberToConvert;
      
      if (from === "F") {
        tempInCelsius = (numberToConvert - 32) * 5/9;
      } else if (from === "K") {
        tempInCelsius = numberToConvert - 273.15;
      }

      let finalNumber = tempInCelsius;
      
      if (to === "F") {
        finalNumber = (tempInCelsius * 9/5) + 32;
      } else if (to === "K") {
        finalNumber = tempInCelsius + 273.15;
      }

      answerDisplay.innerText = finalNumber.toFixed(2);
    }

    inputField.addEventListener('input', calculateTemperature);
    startDropdown.addEventListener('change', calculateTemperature);
    endDropdown.addEventListener('change', calculateTemperature);