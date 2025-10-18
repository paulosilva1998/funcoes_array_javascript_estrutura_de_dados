const vetor = [3,4,2,6,9,7]

// FILTER
const novo = vetor.filter((v) => v % 2 === 0)


const vetor2 = [
    {nome: 'Produto 1', quantidade: 2},
    {nome: 'Produto 2', quantidade: 0},
    {nome: 'Produto 3', quantidade: 8},
    {nome: 'Produto 4', quantidade: 0},
    {nome: 'Produto 5', quantidade: 0},
    {nome: 'Produto 6', quantidade: 15},
]

const emEstoque = vetor2.filter(p => p.quantidade === 0)
console.log(emEstoque)




