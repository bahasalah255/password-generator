function GeneratePass() {
    const length = document.getElementById("length").value;
    const upper = document.getElementById("upper").checked;
    const specialChars = document.getElementById("specialChars").checked;
    const numbers = document.getElementById("numbers").checked;
    const result = document.getElementById("result");
    let chars =  ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
    if(upper){
     chars = chars.concat(chars.map(c => c.toUpperCase()) );


    }
    if(specialChars){
        chars = chars.concat(["é","{","#","[","|","`","@","ç",")","}","*","-"]);

    }
    if(numbers){
        chars = chars.concat(["1","2","3","4","5","6","7","8","9"]);
    }

    let password = '';

    for(let i = 0; i < length;i++) {
      const randomindex = Math.floor(Math.random() * chars.length);
      password += chars[randomindex]
    }

    result.textContent = `the Password is ${password}`
}