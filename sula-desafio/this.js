

/*
THIS
this em inglês significa "isto"

no javascript, o this faz refeencia:

node => modules.exports
web => window

escopo: 
=> gobal -> quando começamos a escever a nossa aplicação.
no contexto global, o this faz referencia ao objeto global,
que é o objeto window no  vanegador de internet ou ao objeto global no node.js
=> Loacal -> por exemplo, dentro de uma função! 
*/ 

console.log(this === module.exports)
const person = {
    name: "Railton",
    age: 31,
    talk: function() {
        console.log("ola")
        
    }
}