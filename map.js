const vetor = [3,4,2,6,9,7]

// MAP

const novo = vetor.map(
    valor => (valor % 2 === 1) ? 2 * valor : valor
)

// console.log(vetor)
// console.log(novo)

const vetor2 = [
    {nome: 'Produto 1', quantidade: 2},
    {nome: 'Produto 2', quantidade: 0},
    {nome: 'Produto 3', quantidade: 8},
    {nome: 'Produto 4', quantidade: 0},
    {nome: 'Produto 5', quantidade: 0},
    {nome: 'Produto 6', quantidade: 15},
]

const nomes = vetor2.map(p => p.quantidade)

console.log(nomes)