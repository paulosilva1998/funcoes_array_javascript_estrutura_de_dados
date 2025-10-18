const vetor = [3,4,2,6,9,7]

// EVERY

const todosSaoPares = vetor.every(v => v % 2 === 0)

const todosSaoPares2 = 
    vetor[0] % 2 === 0 &&
    vetor[1] % 2 === 0 &&
    vetor[2] % 2 === 0 &&
    vetor[3] % 2 === 0 &&
    vetor[4] % 2 === 0 &&
    vetor[5] % 2 === 0