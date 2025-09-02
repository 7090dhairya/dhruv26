class password{
    constructor(){
        console.log("this is the password generator")
        this.pass= ""
    }

    genpass(len){//this is not a fucntion but a feature of class password

    let chars = "abcdefghijklmnopqrstuvwxyz"
    let num = "1234567890"
    let special  = "!@#$%^&*()"
    let all = chars+chars.toUpperCase()+num+special
    this.pass = ""
     for (let i = 0 ;i<len ; i++ )
        {
     this.pass += all[Math.floor(Math.random()*all.length)]
      }
 return this.pass
    }


}


let generator = new password()
 document.getElementById("generate").addEventListener("click", function(){

let password = generator.genpass(5)
alert(`the generated password is${password}`)
})
