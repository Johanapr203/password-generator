const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T",
    "U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r",
    "s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#",
    "$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];
let pswdOne = document.getElementById("pswd-one")
let pswdTwo = document.getElementById("pswd-two")

function generatePswd() {
    let fixed_length = 14;
    let randomString = " "
    let randomString2 = " "

    for (let i = 0; i < fixed_length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length)
        randomString += characters[randomIndex]
        pswdOne.textContent = randomString;
    }

    for (let i = 0; i < fixed_length; i++) {
        let randomIndex2 = Math.floor(Math.random() * characters.length)
        randomString2 += characters[randomIndex2]
        pswdTwo.textContent = randomString2;
    }
}