// Buffer é uma representação de um espaço na memória do computador, usado para transitar dados de uma maneira muito rápida, eles são enviados para outro lugar de uma maneira muito performatico
// Ele guarda os dados de maneira binária, sendo mais performática do que guardar string.
// É uma maneira mmais performática que podemos ler e escrever da memória, usando linguagem binária

const buf = Buffe.from("Ok");

console.log(buf); // <Buffer 68 65 6c 6c 6f>
console.log(buf.toJSON()); // { type: 'Buffer', data: [ 104, 101, 108, 100, 111 ] }
