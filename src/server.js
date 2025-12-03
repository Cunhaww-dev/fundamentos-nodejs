// Este é o arquivo principal da aplcicação
// Em package "npm run dev" utilizamos a flag --watch para que o servidor fique observando mudanças no código e facilitar o alias para iniciar o servidor

// ESModules = import/export
import http from "node:http";
import { json } from "./middlewares/json.js";
import { routes } from "./routes.js";
import { extractQueryParams } from "./utils/extract-query-params.js";

// 3 formas de o front enviar informações para a API:
// Query Parametres  -  http://localhost:3333/users?userId=1 (Nome(userId) e valor(1))  -  URL Stateful = Enviar informações que não são sensíveis (filtros e paginação).
// Route Parametres  -  GET http://localhost:333/users/1  -  Usado para identificação de recurso, e o method ja diz que o ele significa  -  combinação de método, recurso e route param.
// Request body      -  Envio de informações de um formulário, passam pelo protocolo HTTPS por tanto são mais seguros, não mantem os dados URL.

// Toda informação sensível não pode ser enviada na URL

// UUID => Unique Universal ID (ID único universal)

// - Criar usuários
// - Listagem de usuários
// - Edição de usuários
// - Remoção de usuários

// - HTTP é composta de
//    - Método HTTP
//    - URL

// GET, POST, PUT, PATCH, DELETE (Métodos mais utilizados)

// GET => Buscar uma recurso do back-end
// POST => Criar uma recurso
// PUT => Editar/Atualizar um recurso no back-end (atualiza muitos campos ao mesmo tempo)
// PATCH => Atualizar uma informação única/específica de um recurso no back-end (atualiza um único campo)
// DELETE => Deletar um recurso do back-end

// Método mais URL, é basicamente o que da a rota e o resultado final do que vamos executar dentro do back-end
// GET /users => Buscando usuários do back-end
// POST /users => Criando um usuário no back-end

// Stateful - Stateles
// Stateful sempre tem algúm tipo de informação sendo salva em memória, se pararmos a aplicação e rodarmos novamente ela pode perder alguns dados e funcionar de uma maneira diferente.
// Stateles tem suas informações salvas em banco de dados por exemplo, e independente se pararmos essa aplicação e rodarmos noavamente os dados e arquivos continuam o mesmo.

// JSON - Javascript Object Notation (Estrutura de dados), conseguimos transiitar dados de diferentes tipos em várias aplicações

// Cabeçalhos (Requisição/Resposta) => Metadados, são informações adicionais, ela não tem a ver com o dado retornado do back pro front, mas sim como aquele dado pode ser interpretado pelo front-end

// HTTP Status Code => Tem importancia semântica entre a comunicação do front-end com o back-end
// 100-199 informativos, porém não dizem nada de mais
// 200-299 sucess
// 300-399 redirect
// 400-499 Client Error Response, erros originados pela requisição feita pelo front-end, quando informamos uma informação de uma maneira errada
// 500-599 Server Error, erros inesperados.... Alguma coisa esta falhando ou errada no back-end

// Criar um usuário (name, email, password)... O req obtém essas informações da requisição de quem chama o servidor e o res devolve uma resposta.
const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  console.log(method, url);

  await json(req, res);

  const route = routes.find((route) => {
    return route.method === method && route.path.test(url);
  });

  if (route) {
    const routeParams = req.url.match(route.path);

    // console.log(extractQueryParams(routeParams.groups.query));

    const { query, ...params } = routeParams.groups;

    req.params = params;
    req.query = query ? extractQueryParams(query) : {};

    return route.handler(req, res);
  }

  return res
    .writeHead(404) // 404 Not Found
    .end();
});

server.listen(3333); // Indica a porta localhost:3333
