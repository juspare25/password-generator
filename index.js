const characters = [
  // Uppercase A-Z
  "A","B","C","D","E","F","G","H","I","J","K","L","M",
  "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",

  // Lowercase a-z
  "a","b","c","d","e","f","g","h","i","j","k","l","m",
  "n","o","p","q","r","s","t","u","v","w","x","y","z",

  // Numbers 0-9
  "0","1","2","3","4","5","6","7","8","9",

  // Common special characters
  "!","@","#","$","%","^","&","*","(",")",
  "-","_","=","+","[","]","{","}","\\","|",
  ";",":","'","\"",",",".","<",">","/","?",
  "`","~"
]

let pass1El = document.getElementById("pass1-el")
let pass2El = document.getElementById("pass2-el")

function generatePassword() {
    pass1El.textContent = ""
    pass2El.textContent = ""
    for (let i = 0; i < 15; i++) {
        let random1 = Math.floor(Math.random() * characters.length)
        let random2 = Math.floor(Math.random() * characters.length)
        pass1El.textContent += characters[random1]
        pass2El.textContent += characters[random2]

    }
}