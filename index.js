let characters = [
  // Uppercase letters
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',

  // Lowercase letters
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',

  // Digits
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',

  // Symbols
  '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '_', '=', '+',
  '[', ']', '{', '}', ';', ':', "'", '"', '\\', '|', ',', '.', '<', '>', '/', '?', '`', '~', ' '
];
let arrLen = characters.length
console.log("Len: " + characters.length);

let firstPassword = document.getElementById("first-password")
let secondPassword = document.getElementById("second-password")

let randomEl1 = 0
let randomEl2 = 0

function GeneratePassword() {
  let password_1 = ""
  let password_2 = ""
  for (let i = 0; i < 8; i++) {
    randomEl1 = Math.floor(Math.random() * arrLen)
    randomEl2 = Math.floor(Math.random() * arrLen)
    console.log(randomEl1)
    console.log(randomEl2)
    password_1 += characters[randomEl1]
    password_2 += characters[randomEl2]
    console.log(password_1)
    console.log(password_2)
  }
  firstPassword.textContent = password_1
  secondPassword.textContent = password_2
}
