// Streams, conseguimos ler pequenas partes de algo e conseguir trabalhar com esses dados mesmo antes de ler o arquivo por completo
// Elas são mecanismos para ler e escrever dados de forma assíncrona, controlada e em partes

// Importação de clientes via CSV (Excel), o usuário importa o arquivo e salvamos esses dados no banco de dados
// 1gb - 1.000.000
// POST /upload import.csv

// Se não utilizarmos o conceito de Streams o node vai ler esse arquivo de 1gb por completo.
// 10mb/s - 100s, vai demorar 100 segundos para o node ler esse arquivo e fazer as inserções na data base (exemplo)

// Com o coneito de stream o node processa e insere os registros no banco de dados enquanto esta fazendo o processamento desse arquivo

// Readble Streams (Lendo aos poucos) / Writable Streams (Enviado aos poucos)

// req e res são streams nativamente no final das contas, podemos enviar e devolver dados aos poucos

// stdin e stdout - entrada e saída
// stdin é tudo o que o usuário digita no terminal
// process.stdin.pipe(process.stdout);

// Buffer é basicamente uma forma de transicionar dadso entre Streams, é um modelo que o node usapara transitar esses dados

import { Readable, Writable, Transform } from "node:stream";

class OneToHundredStream extends Readable {
  index = 1;

  // Stream de leitura
  // Apenas le os dados da streams
  _read() {
    const i = this.index++;

    setTimeout(() => {
      if (i > 100) {
        this.push(null);
      } else {
        const buf = Buffer.from(String(i));

        this.push(buf);
      }
    }, 1000);
  }
}

class InverseNumberStream extends Transform {
  // Le os dados de um lugar e escreve os dados par aoutro lugar, é utilizada para intermeio (comunicação entre duas Streams)
  _transform(chunk, encoding, callback) {
    const transformed = Number(chunk.toString()) * -1;

    callback(null, Buffer.from(String(transformed)));
  }
}

class MultiplyByTenStream extends Writable {
  // Stream de escrita, não retornamos nada, ela apenas processa o dado
  _write(chunk, encoding, callback) {
    console.log(Number(chunk.toString()) * 10);
    callback();
  }
}

new OneToHundredStream()
  .pipe(new InverseNumberStream()) // pipe Encaminha os dados provindos de uma stream para outra
  .pipe(new MultiplyByTenStream());
