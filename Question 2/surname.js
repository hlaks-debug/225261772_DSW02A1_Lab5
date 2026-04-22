const surnameInput = document.getElementById("surname");
const fontSelect = document.getElementById("font");
const blendBtn = document.getElementById("blend-btn");
const output = document.getElementById("output");

const fontSizeInput = document.getElementById("fontsize");   
const colorSelect = document.getElementById("color");        
const colorPicker = document.getElementById("colorpicker");  
const spacingSlider = document.getElementById("spacing");    
const letterSizeSlider = document.getElementById("lettersize"); 

blendBtn.addEventListener("click", () => {
  output.innerHTML = "";

  const surname = surnameInput.value.trim();
  const font = fontSelect.value;
  const position = document.querySelector("input[name='pos']:checked").value;

  const fontSize = parseInt(fontSizeInput.value) || 16; 
  let color = colorSelect.value;   
    if (colorPicker.value !== "#000000") {
        color = colorPicker.value;     
    }

  const spacing = parseInt(spacingSlider.value);
  const letterSize = parseInt(letterSizeSlider.value);

  if (!surname) return;

  const letters = surname.split("");

  letters.forEach((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.classList.add("letter");

    span.style.fontFamily = font;
    span.style.color = color;
    span.style.fontSize = fontSize + "px";      
    span.style.letterSpacing = spacing + "px";
    span.style.transform = `scale(${letterSize / 20})`; 

    if (position === "seq") {
      span.style.left = (15 + index * (15 + spacing))  + "px";
      span.style.top = (15 + index * 15) + "px";
    } else if (position === "rev") {
      span.style.left = (15 + (letters.length - 1 - index) * (15 + spacing)) + "px";
      span.style.top = (15 + (letters.length - 1 - index) * 15) + "px";
    } else if (position === "rand") {
      span.style.left = Math.floor(Math.random() * 300) + "px";
      span.style.top = Math.floor(Math.random() * 100) + "px";
    }

    output.appendChild(span);
  });
});
