// 01 - Peça ao usuário para digitar 3 nomes e exiba todos juntos na tela.
function arrayChallenge01(){
    let namesAdded=[];
    let qntPerguntas=Number(prompt(`Quantos nomes você quer juntar?\n(Digite em algarismos)`))
    
    if (typeof qntPerguntas === Number || !isNaN(qntPerguntas)){
        for (let i=1; i<=qntPerguntas; i++){
            namesAdded.push(prompt(`Insira o ${i}º nome:`))
        }
        let namesWithoutComma=namesAdded.join(" ")
        alert(`"${namesWithoutComma}"`);

    }else{
        alert(`Tente novamente e escreva em algarismos.`)
    }
}
// 02 - Peça ao usuário para digitar 5 cidades e mostre a primeira e a última digitada.
function arrayChallenge02(){
    let cities = [];
    
    for (let i = 1; i<=5; i++){
        cities.push(prompt(`Insira a ${i}ª cidade:`))
    }
    let lastElement = cities[cities.length-1];

    alert(`1º Cidade: ${cities[0]} \n5ª Cidade: ${lastElement}`)
}
// 03 - Solicite 4 frutas e exiba em ordem inversa.
function arrayChallenge03(){
    let fruits = []

    for (let i=1; i<=4; i++){
        fruits.push(prompt(`Insira a ${i}ª fruta:`))
    }

    alert(fruits.reverse().join(", "))

}
// 04 - Solicite 3 filmes, depois pergunte um índice (0 a 2) e mostre o filme nessa posição.
function arrayChallenge04(){
    let movies = [];

    for (let i=1; i<=3; i++){
        movies.push(prompt(`Insira o filme ${i} de 3:`))
    }
    let movieIndex=parseInt(prompt(`Insira o índice do filme desejado:`))
    
    alert(`${movieIndex}º Filme: ${movies[movieIndex-1]}`)


}
// 05 - Peça 5 números e mostre a soma deles.
function arrayChallenge05(){
    let numbers=[];
    let numbersSum=0;
    let numberQnt=prompt(`Quantos números você quer somar?`)
        for (let i=0; i<numberQnt; i++){
            numbers.push(parseFloat(prompt(`Insira o ${i+1}º número:`)))
        }
        for (let i = 0; i < numbers.length; i++) {
            numbersSum=parseFloat(numbersSum+numbers[i])
        }
    alert(`Soma dos números: ${numbersSum}`)
}
// 06 - Peça 3 palavras e diga quantas letras cada uma possui.
function arrayChallenge06(){
    let words = []

    for (let i=0;i<3;i++){
        words.push(prompt(`Insira a ${i+1}ª palavra:`))
    }
    
    for (let i=0;i<words.length;i++){
        alert(`A palavra "${words[i]}" tem ${words[i].length} letras:\n"${words[i].split("").join(", ")}"`)
    }
}
// 07 - Solicite 4 comidas favoritas, depois pergunte um índice e troque por uma nova comida.
function arrayChallenge07(){
    let food = [];
    let foodQnt = prompt(`Quantas comidas favoritas você tem?`)

        for(let i=0; i<foodQnt; i++){
            food.push(prompt(`Insira a ${i+1}ª comida favorita:`))
        }
    let foodList = ""
        for (let i=0;i<food.length;i++){
            foodList+=`${i+1}. ${food[i]};\n`
        }
    if (confirm(`Sua lista de comidas favoritas:\n${foodList}\nVocê deseja alterar alguma comida da lista?`)){
        let foodChanged = prompt(`Qual comida você deseja alterar?\n${foodList}`)
            if (foodChanged-1<food.length){
                let foodNewValue = prompt(`Por qual comida você quer trocar a comida ${food[foodChanged-1]}?`)
                food[foodChanged-1]=foodNewValue
        
                foodList=""
                for (let i=0;i<food.length;i++){
                    foodList+=`${i+1}. ${food[i]};\n`
                }
        
                alert(`Agora sua lista de comidas favoritas é:\n${foodList}`)
            }else{
                alert(`A comida nº ${foodChanged} não existe.`)
                return
            }
    }else{
        alert(`Ok! Então sua lista de comidas favoritas é:\n${foodList}`)
    }
}
// 08 - Peça 5 nomes e depois pergunte um nome para buscar na lista, dizendo se foi encontrado.
function arrayChallenge08(){
   let names = []

    for (let i=0; i<5; i++){
        names.push(prompt(`Insira o ${i+1}º nome:`))
    }
    let nameList = ""
        for (let i=0;i<names.length;i++){
            nameList+=`${i+1}.${names[i]};\n`
        }
console.log(nameList)

    let nameAsked = prompt(`Insira um nome escrito na lista:`)

        if (names.includes(nameAsked)){
            alert(`O nome ${nameAsked} foi encontrado na lista!\nEle é o ${names.indexOf(nameAsked)+1}º nome informado:\n${nameList}`)
        }else{
            alert(`O nome ${nameAsked} não foi informado.`)
        }
}
// 09 - Solicite 5 notas e mostre a média final.
function arrayChallenge09(){
    let grades = []

    for (i=0;i<5;i++){

    }
}
// 10 -  Peça 4 palavras e forme uma frase com elas.
























// function arrayChallenge02(){
//     let cities = [];
    
//     for (let i = 1; i<=5; i++){
//         cities.push(prompt(`Insira a ${i}ª cidade:`))
//     }
//     let lastIndex = cities.indexOf(cities[lastElement]);
//     let lastElement = cities[cities.length-1];
//     alert(`1º Cidade: ${cities[0]} \n ${lastIndex}ª Cidade: ${lastElement}`)


// function arrayChallenge02(){
    //     let cities = [];
    
    //     for (let i = 1; i<=5; i++){
        //         cities.push(prompt(`Insira a ${i}ª cidade:`))
        //     }
//     alert(cities.join("\n"))