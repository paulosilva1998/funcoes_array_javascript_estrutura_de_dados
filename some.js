const vetor = [3,4,2,6,9,7]

// SOME

const existeAlgumPar = vetor.some(v => v % 2 === 0)
console.log(existeAlgumPar)

const existeAlgumPar2 = 
    vetor[0] % 2 === 0 || 
    vetor[1] % 2 === 0 ||
    vetor[2] % 2 === 0 ||
    vetor[3] % 2 === 0 ||
    vetor[4] % 2 === 0 ||
    vetor[5] % 2 === 0
