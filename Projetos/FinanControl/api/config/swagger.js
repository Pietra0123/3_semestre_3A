import { response } from "express"

const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API de Controle Financeiro - FinanControl',
        description: 'Documentação da API do sistema FinanControl',
        version: '1.0.0'
    },
    servers: [
        { url: 'http://localhost:3000', description: 'localhost' },
        { url:  'https://apifinancontrol-peach.vercel.app', description: "Vercel"}
    ],
    tags: [
        { name: 'Usuários', description: 'Operações relacionadas aos usuários' },
        { name: 'Categorias', description: 'Operações relacionadas as Categorias' },
        { name: 'SubCategorias', description: 'Operações relacionadas as SubCategorias' },
        { name: 'Transações', description: 'Operações relacionadas as Transações' }
    ],
    paths: {
        "/usuarios": {
            get: {
                tags: ["Usuários"],
                summary: "Listar todos os usuários",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "apllication/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Usuarios' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Usuários'],
                summary: 'Cadastrar novo usuário',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Recebe nome, email, senha para cadastrar novo usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: ['Usuários'],
                summary: 'Atualizar todos os dados do usuário',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Atualiza todos os dados de um usuário existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Usuario" },
                            example: {
                                nome: "Ricardo Santos",
                                email: "ricardo5@sesisp.com",
                                senha: "senhaAtualizada"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário atualizado com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Usuários'],
                summary: 'Remover Usuário',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Remove usuário existente pelo ID',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário removido com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },

        },
        //Swagger Login
        "/login": {
            post: {
                tags: ['Usuários'],
                summary: 'Realizar Login',
                description: "Autentica um usuário e retorna seus dados",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/categorias": {
            get: {
                tags: ["Categorias"],
                summary: "Listar todas as categorias",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Categorias' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Categorias'],
                summary: 'Cadastrar Categoria',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Recebe nome, descrição, cor, icone e tipo para cadastrar nova categoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Categoria"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Categoria cadastrada com sucesso!",
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/categorias/{id_categoria}": {
            put: {
                tags: ['Categorias'],
                summary: 'Atualizar dados da categoria',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Atualiza os dados de uma categoria existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser atualizada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Categoria" },
                            example: {
                                "nome": "Tipo Alimentação",
                                "descricao": "Descrição da categoria",
                                "cor": "#FF0000",
                                "icone": "nomeicone",
                                "tipo": "E",
                                "ativo": true
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Categoria atualizada com sucesso!"
                    },
                    404: {
                        description: "Categoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Categoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
            delete: {
                tags: ['Categorias'],
                summary: 'Remover Categoria',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Remove categoria existente pelo ID',
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser removida",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Categoria removida com sucesso!"
                    },
                    404: {
                        description: "Categoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Categoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/subcategorias": {
            get: {
                tags: ["SubCategorias"],
                summary: "Listar todas as subcategorias",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "SubCategorias obtidas com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_SubCategorias' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["SubCategorias"],
                summary: "Cadastrar nova subcategoria",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Recebe nome, descrição e id_categoria para cadastrar nova subcategoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_SubCategoria"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "SubCategoria cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/subcategorias/{id_subcategoria}": {
            put: {
                tags: ['SubCategorias'],
                summary: 'Atualizar dados da subcategoria',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: 'Atualiza os dados de uma subcategoria existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser atualizada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_SubCategoria" },
                            example: {
                                "nome": "Tipo Alimentação",
                                "id_categoria": 1,
                                "ativo": true
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "SubCategoria atualizada com sucesso!"
                    },
                    404: {
                        description: "SubCategoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "SubCategoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
            delete: {
                tags: ["SubCategorias"],
                summary: "Remover subcategoria",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Remove uma subcategoria existente",
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser removida",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "SubCategoria removida com sucesso!"
                    },
                    404: {
                        description: "SubCategoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "SubCategoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/transacoes": {
            get: {
                tags: ["Transações"],
                summary: "Listar todas as transações",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Listar_Transacoes" }
                                }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },

            post: {
                tags: ["Transações"],
                summary: "Cadastrar nova transação",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Transacao"
                            },
                            example: {
                                valor: 100.50,
                                descricao: "Compra mercado",
                                data_vencimento: "2026-04-10",
                                data_pagamento: "2026-04-09",
                                tipo: "E",
                                id_categoria: 1,
                                id_subcategoria: 2
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Transação cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },

        "/transacoes/{id_transacao}": {
            put: {
                tags: ["Transações"],
                summary: "Atualizar transação (completa)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Atualiza todos os campos da transação",
                parameters: [
                    {
                        name: "id_transacao",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizar_Transacao"
                            },
                            example: {
                                valor: 200,
                                descricao: "Conta de luz",
                                data_vencimento: "2026-04-15",
                                data_pagamento: "2026-04-14",
                                tipo: "S",
                                id_categoria: 1,
                                id_subcategoria: 3
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Transação atualizada com sucesso!"
                    },
                    404: {
                        description: "Transação não encontrada"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },

            delete: {
                tags: ["Transações"],
                summary: "Remover transação",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_transacao",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Transação removida com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/transacoes/tipo/{tipo}": {
            get: {
                tags: ["Transações"],
                summary: "Listar todas as transações por tipo (entrada ou saida)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [{
                    name: "tipo",
                    in: "path",
                    required: true,
                    description: "Tipo transação (E = Entrada / S = Saida)",
                    schema: { type: "string", enum: ["E", "S"], example: "S" }
                }],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Listar_Transacoes" }
                                }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
        },
        "/transacoes/categoria/{id_categoria}": {
    get: {
        tags: ["Transações"],
        summary: "Listar transações por categoria",
        security: [
                    {
                        bearerAuth: []
                    }
                ],
        parameters: [
            {
                name: "id_categoria",
                in: "path",
                required: true,
                description: "ID da categoria",
                schema: {
                    type: "integer",
                    example: 1
                }
            }
        ],
        responses: {
            200: {
                description: "Transações filtradas por categoria",
                content: {
                    "application/json": {
                        schema: {
                            type: "array",
                            items: { $ref: "#/components/schemas/Listar_Transacoes" }
                        }
                    }
                }
            },
            500: {
                description: "Erro interno no servidor"
            }
        }
    }
},

"/transacoes/subcategoria/{id_subcategoria}": {
    get: {
        tags: ["Transações"],
        summary: "Listar transações por subcategoria",
        security: [
                    {
                        bearerAuth: []
                    }
                ],
        parameters: [
            {
                name: "id_subcategoria",
                in: "path",
                required: true,
                description: "ID da subcategoria",
                schema: {
                    type: "integer",
                    example: 2
                }
            }
        ],
        responses: {
            200: {
                description: "Transações filtradas por subcategoria",
                content: {
                    "application/json": {
                        schema: {
                            type: "array",
                            items: { $ref: "#/components/schemas/Listar_Transacoes" }
                        }
                    }
                }
            },
            500: {
                description: "Erro interno no servidor"
            }
        }
    }
},
"/transacoes/periodo": {
            get: {
                tags: ["Transações"],
                summary: "Listar todas as transações",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "inicio",
                        in: "query",
                        required: true,
                        description: "Data de início do período",
                        schema: { type: "string", example: "01/04/2026" }
                    },
                    {
                        name: "fim",
                        in: "query",
                        required: true,
                        description: "Data de fim do período",
                        schema: {
                            type: "string",
                            format: "date",
                            example: "13/04/2026"
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Transacoes' }
                                }
                            }
                        }
                    }
                }
            },

            post: {
                tags: ['Transações'],
                summary: 'Cadastrar nova transação',
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Recebe valor, descrição, data_registro, data_vencimento, data_pagamento, tipo, id_categoria e id_subcategoria para cadastrar nova transação",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Transacao"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Transação cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
        },
 "/transacoes/agendar": {
  post: {
    tags: ["Transações"],
    summary: "Agendar compromisso único",
    security: [{ bearerAuth: [] }],
    description: "Verifica se já existe transação na mesma data e categoria",

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            $ref: "#/components/schemas/Cadastrar_Transacao"
          },
          example: {
            valor: 100,
            descricao: "teste",
            data_vencimento: "26/05/2026",
            data_pagamento: "26/05/2026",
            tipo: "E",
            id_categoria: 1,
            id_subcategoria: 2
          }
        }
      }
    },

    responses: {
      201: {
        description: "agendamento realizado com sucesso!"
      },
      409: {
        description: "Conflito de agendamento"
      },
      500: {
        description: "Erro interno"
      }
    }
  }
},

 "/dashboard": {
        "get": {
            "summary": "Obtém todos os dados consolidados do dashboard",
            "description": "Retorna o resumo do mês atual, gastos por categoria, maiores despesas, evolução mensal e as transações mais recentes em uma única chamada.",
            "responses": {
            "200": {
                "description": "Dados do dashboard retornados com sucesso.",
                "content": {
                "application/json": {
                    "schema": {
                    "type": "object",
                    "properties": {
                        "resumoMesAtual": {
                        "type": "object",
                        "properties": {
                            "entradas": { "type": "number", "example": 5500.00 },
                            "saidas": { "type": "number", "example": 3200.50 },
                            "saldo": { "type": "number", "example": 2299.50 }
                        }
                        },
                        "categorias": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                            "nome": { "type": "string", "example": "Alimentação" },
                            "total": { "type": "number", "example": 1250.00 }
                            }
                        }
                        },
                        "maioresGastos": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                            "descricao": { "type": "string", "example": "Aluguel" },
                            "valor": { "type": "number", "example": 1500.00 },
                            "data": { "type": "string", "example": "10/05/2026" }
                            }
                        }
                        },
                        "evolucaoMensal": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                            "mes": { "type": "string", "example": "05/2026" },
                            "entradas": { "type": "number", "example": 5500.00 },
                            "saidas": { "type": "number", "example": 3200.50 }
                            }
                        }
                        },
                        "ultimasTransacoes": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                            "descricao": { "type": "string", "example": "Supermercado" },
                            "valor": { "type": "number", "example": 180.30 },
                            "tipo": { "type": "string", "example": "S", "description": "E para Entrada, S para Saída" },
                            "data": { "type": "string", "example": "17/05/2026" }
                            }
                        }
                        }
                    }
                    }
                }
                }
            },
            "500": {
                "description": "Erro interno do servidor ao processar as consultas do banco.",
                "content": {
                "application/json": {
                    "schema": {
                    "type": "object",
                    "properties": {
                        "error": { "type": "string", "example": "An error occurred while executing the query" }
                    }
                    }
                }
                }
            }
            }
        }
        },



    //Swagger Login
        "/login": {
            post: {
                tags: ['Usuários'],
                summary: 'Realizar Login',
                description: "Autentica um usuário e retorna seus dados",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },

    },

    components: {
        securitySchemes:{
            bearerAuth:{
               type: 'http',
               scheme: 'bearer',
               bearerFormat: 'JWT',
               description: 'Inspira o token JWT obtido no login'
            }
        },
        schemas: {
            Listar_Usuarios: {
                type: 'object',
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" }
                }
            },
            Cadastrar_Usuario: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo_acesso: { type: "string", example: "Administrador" }
                }
            },
            Atualizar_Usuario: {
                type: 'object',
                required: ["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", example: "Nina" },
                    email: { type: "string", example: "nina@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo_acesso: { type: "string", example: "Administrador" }
                }
            },
            Login_Usuario: {
                type: 'object',
                required: ['email', 'senha'],
                properties: {
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Resposta_Login: {
                type: 'object',
                properties: {
                    message: { type: 'string', example: 'Login realizado com sucesso' },
                    token: {
                        type: 'string',
                        description: 'Token JWT gerado',
                        example: 'jpjpqjwppwjxpXJPX'
                    },
                    usuario: {
                        type: 'object',
                        properties: {
                            id_usuario: { type: "integer", example: 1 },
                            email: { type: "string", example: "ricardo2@email.com" },
                            senha: { type: "string", example: "Senha123" }
                        }
                    }
                }
            },
            Listar_Categorias: {
                type: 'object',
                properties: {
                    id_categoria: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Tipo Alimentação" },
                    descricao: { type: "text", example: "Descrição da categoria" },
                    cor: { type: "string", example: "#FF0000" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" }
                }
            },
            Cadastrar_Categoria: {
                type: 'object',
                required: ['nome', 'descricao', 'cor', 'icone', 'tipo'],
                properties: {
                    nome: { type: "string", example: "Tipo Alimentação" },
                    descricao: { type: "text", example: "Descrição da categoria" },
                    cor: { type: "string", example: "#FF0000" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" }
                }
            },
            Atualizar_Categoria: {
                type: 'object',
                required: ['nome', 'descricao', 'cor', 'icone', 'tipo'],
                properties: {
                    nome: { type: "string", example: "Tipo Alimentação" },
                    descricao: { type: "text", example: "Descrição da categoria" },
                    cor: { type: "string", example: "#FF0000" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" }
                }
            },
            Listar_SubCategorias: {
                type: 'object',
                properties: {
                    id_subcategoria: { type: "integer", example: 1 },
                    id_categoria: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Alimentação" },
                    ativo: { type: "boolean", example: true }
                }
            },
            Cadastrar_SubCategoria: {
                type: 'object',
                required: ['nome', 'id_categoria'],
                properties: {
                    nome: { type: "string", example: "Alimentação" },
                    id_categoria: { type: "integer", example: 1 }
                }
            },
            Atualizar_SubCategoria: {
                type: 'object',
                required: ['nome', 'id_categoria'],
                properties: {
                    nome: { type: "string", example: "Alimentação" },
                    id_categoria: { type: "integer", example: 1 }
                }
            },
            Listar_Transacoes: {
                type: 'object',
                required: ['nome', 'descricao', 'cor', 'icone', 'tipo'],
                properties: {
                    id_transacao: { type: "integer", example: 1 },
                    valor: { type: "number", example: 150.00 },
                    descricao: { type: "string", example: "consulta médica" },
                    data_registro: { type: "string", example: "06/04/2026" },
                    data_vencimento: { type: "string", example: "16/04/2026" },
                    data_pagamento: { type: "string", example: "20/04/2026" },
                    tipo: { type: "string", enum: ["E", "S"], example: "E" },
                    nome_categoria: { type: "string", example: "Saúde" },
                    nome_subcategoria: { type: "string", example: "Consulta Médica" }
                }
            },
            Cadastrar_Transacao: {
                type: "object",
                required: ["valor", "tipo"],
                properties: {
                    valor: { type: "number" },
                    descricao: { type: "string" },
                    data_vencimento: { type: "string" },
                    data_pagamento: { type: "string" },
                    tipo: { type: "string" },
                    id_categoria: { type: "integer" },
                    id_subcategoria: { type: "integer" }
                }
            },
            Atualizar_Transacao: {
                type: 'object',
                required: ['valor', 'descricao', 'data_registro', 'data_vencimento', 'data_pagamento', 'tipo', 'id_categoria', 'id_subcategoria'],
                properties: {
                    valor: { type: "number", example: 1000.00 },
                    descricao: { type: "string", example: "Consulta médica" },
                    data_registro: { type: "string", example: "10/10/2010" },
                    data_vencimento: { type: "string", example: "10/10/2010" },
                    data_pagamento: { type: "string", example: "10/10/2010" },
                    tipo: { type: "string", enum: ["E", "S"], example: "E" },
                    id_categoria: { type: "integer", example: 1 },
                    id_subcategoria: { type: "integer", example: 1 }
                }
            },
        
        }
    }
}

export default documentacao