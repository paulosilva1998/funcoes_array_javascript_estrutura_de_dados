const vetor = [
    {preco: 3, quantidade: 2},
    {preco: 13, quantidade: 1},
    {preco: 63, quantidade: 4}
]

const total = vetor.reduce(function(anterior, p){
    return p.preco * p.quantidade + anterior
}, 0)

const total2 = vetor.reduce(
        (a, p) => [...a, p.preco * p.quantidade], []
)

console.log(total, total2)
