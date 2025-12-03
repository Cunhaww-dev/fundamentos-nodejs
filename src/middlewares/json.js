// Middlaware é um interceptador, dentro do node ele é uma função que intercepta a requisição.
// Middlawares são faceis de serem reconhecidos pois sempre importam (req, res)

// Converte o corpo da requisição em JSON e avisa o front-end que os dados serão sempre retornados em JSON
export async function json(req, res) {
  const buffers = [];

  for await (const chunk of req) {
    buffers.push(chunk);
  }

  try {
    req.body = JSON.parse(Buffer.concat(buffers).toString()); // Corpo da requisição
  } catch {
    req.body = null;
  }

  res.setHeader("Content-type", "application/json"); //setHeaders para criação de cabeçalho, são enviados do back-end para o front-end quando devolvemos uma resposta para o front que solicitou um requisição ao back-end
}
