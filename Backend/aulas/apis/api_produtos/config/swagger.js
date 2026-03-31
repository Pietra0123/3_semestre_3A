const documentacao = {
    openapi: "3.0.3",
    info: {
        title: 'API de Ordem de Serviço',
        version: '1.0.0',
        description: 'Documentação da API',
    },
    servers: [
        { url: 'http://localhost:3000', description: 'Localhost' },
        { url: 'http://', description: 'Vercel' }
    ],
    tags: [
        { name: 'Usuários', description: 'Operações relacionadas a usuários' },
        { name: 'Produtos', description: 'Operações relacionadas a produtos' }
    ],

    paths: {
        
        '/usuarios': {
            get: {
                tags: ['Usuários'],
                summary: 'Listar usuários',
                responses: {
                    200: {
                        description: 'Sucesso',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'array',
                                    items: { $ref: '#/components/schemas/Usuario' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Usuários'],
                summary: 'Cadastrar usuário',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UsuarioInput' }
                        }
                    }
                },
                responses: {
                    201: { description: 'Usuário criado' }
                }
            }
        },

        '/usuarios/{id_usuario}': {
            put: {
                tags: ['Usuários'],
                summary: 'Atualizar usuário completo',
                parameters: [
                    {
                        name: 'id_usuario',
                        in: 'path',
                        required: true,
                        schema: { type: 'integer' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UsuarioInput' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Atualizado' },
                    404: { description: 'Não encontrado' }
                }
            },

            patch: {
                tags: ['Usuários'],
                summary: 'Atualizar parcialmente usuário',
                parameters: [
                    {
                        name: 'id_usuario',
                        in: 'path',
                        required: true,
                        schema: { type: 'integer' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UsuarioUpdate' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Atualizado' },
                    400: { description: 'Nenhum campo enviado' },
                    404: { description: 'Não encontrado' }
                }
            },

            delete: {
                tags: ['Usuários'],
                summary: 'Remover usuário',
                parameters: [
                    {
                        name: 'id_usuario',
                        in: 'path',
                        required: true,
                        schema: { type: 'integer' }
                    }
                ],
                responses: {
                    200: { description: 'Removido' },
                    404: { description: 'Não encontrado' }
                }
            }
        },
        "/login": {
             post:{
                tags:['Autenticação'],
                summary: 'Realizar login',
                description: 'Autentica um usuario e retorna id e nome',
                requestBody: {
                    required: true,
                    content:{
                        "application/json":{
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses:{
                    200:{
                        description: "Login realizado com sucesso!",
                        content: {
                            "application/json":{
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                     },
                     400:{ description: "Email e senha são obrigatórios" },
                     401:{ description: "Credenciais inválidas" },
                    500:{ description: "Erro interno no servidor" }
                }
            }
        },
     
        '/produtos': {
            get: {
                tags: ['Produtos'],
                summary: 'Listar produtos',
                responses: {
                    200: {
                        description: 'Sucesso',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'array',
                                    items: { $ref: '#/components/schemas/Produto' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Produtos'],
                summary: 'Cadastrar produto',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ProdutoInput' }
                        }
                    }
                },
                responses: {
                    201: { description: 'Produto criado' }
                }
            }
        },

        '/produtos/{id_produtos}': {
            put: {
                tags: ['Produtos'],
                summary: 'Atualizar produto completo',
                parameters: [
                    {
                        name: 'id_produtos',
                        in: 'path',
                        required: true,
                        schema: { type: 'integer' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ProdutoInput' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Atualizado' },
                    404: { description: 'Não encontrado' }
                }
            },

            patch: {
                tags: ['Produtos'],
                summary: 'Atualizar parcialmente produto',
                parameters: [
                    {
                        name: 'id_produtos',
                        in: 'path',
                        required: true,
                        schema: { type: 'integer' }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ProdutoUpdate' }
                        }
                    }
                },
                responses: {
                    200: { description: 'Atualizado' },
                    400: { description: 'Nenhum campo enviado' },
                    404: { description: 'Não encontrado' }
                }
            },

            delete: {
                tags: ['Produtos'],
                summary: 'Remover produto',
                parameters: [
                    {
                        name: 'id_produtos',
                        in: 'path',
                        required: true,
                        schema: { type: 'integer' }
                    }
                ],
                responses: {
                    200: { description: 'Removido' },
                    404: { description: 'Não encontrado' }
                }
            }
        }
    },

    components: {
        schemas: {
         
            Usuario: {
                type: 'object',
                properties: {
                    id_usuario: { type: 'integer', example: 1 },
                    nome: { type: 'string', example: 'Pietra' },
                    email: { type: 'string', example: 'pietra@email.com' }
                }
            },

            UsuarioInput: {
                type: 'object',
                required: ['nome', 'email', 'senha'],
                properties: {
                    nome: { type: 'string', example: 'Pietra' },
                    email: { type: 'string', example: 'pietra@email.com' },
                    senha: { type: 'string', example: '123456' }
                }
            },

            UsuarioUpdate: {
                type: 'object',
                properties: {
                    nome: { type: 'string' },
                    email: { type: 'string' },
                    senha: { type: 'string' }
                }
            },

   
            Produto: {
                type: 'object',
                properties: {
                    id_produtos: { type: 'integer', example: 1 },
                    nome: { type: 'string', example: 'Iphone 16' },
                    preco: { type: 'number', example: 5489.00 },
                    url_imagem: { type: 'string' },
                    link_produto: { type: 'string' },
                    categoria: { type: 'string', example: 'Eletronico' },
                    frete_gratis: { type: 'boolean', example: true },
                    descricao: { type: 'string', example: 'Novo 256GB Branco' }
                }
            },

            ProdutoInput: {
                type: 'object',
                required: ['nome', 'descricao', 'categoria'],
                properties: {
                    nome: { type: 'string' },
                    preco: { type: 'number' },
                    url_imagem: { type: 'string' },
                    link_produto: { type: 'string' },
                    categoria: { type: 'string' },
                    frete_gratis: { type: 'boolean' },
                    descricao: { type: 'string' }
                }
            },

            ProdutoUpdate: {
                type: 'object',
                properties: {
                    nome: { type: 'string' },
                    preco: { type: 'number' },
                    url_imagem: { type: 'string' },
                    link_produto: { type: 'string' },
                    categoria: { type: 'string' },
                    frete_gratis: { type: 'boolean' },
                    descricao: { type: 'string' }
                }
            },
            Login_Usuario : {
                type: 'object',
                require: true,
                properties: {
                   email: { type: 'string', example: 'pietra@email.com' },
                    senha: { type: 'string', example: '12345' },
                   
                }
            
        },
         Resposta_Login : {            
                type: 'object',  
               message: {type: 'string', example: 'Login realizado com sucesso'},
               usarios:{
                type: 'object',
                 properties: {
                    id_usuario: { type: 'integer', example: "pietra" },
                    nome: { type: 'string', example: 'Pietra' },
                }
               }
             
            }
        }
    }
};

export default documentacao;