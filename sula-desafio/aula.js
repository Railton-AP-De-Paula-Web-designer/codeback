

/*
 CLASSES     */

//const person = {
  //  name: 'Railton',
    //age: 28,
    //talk: function() {
     //   console.log(`Hello, my name is ${this.name}`);
    //}
//}

class person {
    constructor(name, age){
        console.log(`Hello, I'm ${name}`)

        this.name = name
        this.age = age
    }
  
    talk(){
        console.log(`Hello, my name is ${this.name} and i'm ${this.age} years old`);
    }
}
const newperson = new person("h1", 28)
const newperson1 = new person("Railton", 31)
const newperson2 = new person("h2", 32)
const newperson3 = new person("h3", 35)
//prestar atenção perca de tempo por causa de letras MAIUSCULAS



newperson.talk()
newperson1.talk()
newperson2.talk()
newperson3.talk()