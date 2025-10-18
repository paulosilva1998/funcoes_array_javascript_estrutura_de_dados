const vetor = [2,3,4,25,6,7,8]


// Se um elemento está em um vetor
if (vetor.includes(5)) {
    console.log('número 5 está presente')
}else {
    console.log('número 5 NÃO está presente')
}


// subconjunto de um vetor
const novo = vetor.slice(vetor.indexOf(4)+1, vetor.indexOf(4)+3)
console.log(novo)

