const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API Barbearia - BarberMatch',
        description: 'Documentação da API de agendamentos de barbearia',
        version: '1.0.0'
    },
    servers: [
        { url: 'http://localhost:3000', description: 'localhost' },
        { url: 'https://barber-match-lilac.vercel.app', description: 'Api Barbearia Vercel' }
    ],
    tags: [
        { name: 'Usuários', description: 'Operações relacionadas aos usuários' },
        { name: 'Serviços', description: 'Operações relacionadas aos serviços' },
        { name: 'Agendamentos', description: 'Operações relacionadas aos agendamentos' }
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
                        description: "Usuários listados com sucesso",
                        content: {
                            "application/json": {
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
                tags: ["Usuários"],
                summary: "Cadastrar novo usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Cadastrar_Usuario" }
                        }
                    }
                },
                responses: {
                    201: { description: "Usuário cadastrado com sucesso" }
                }
            }
        },

        "/usuarios/{id_usuario}": {
            put: {
                tags: ["Usuários"],
                summary: "Atualizar usuário",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Usuario" }
                        }
                    }
                },
                responses: {
                    200: { description: "Usuário atualizado" },
                    404: { description: "Usuário não encontrado" }
                }
            },
            delete: {
                tags: ["Usuários"],
                summary: "Remover usuário",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                responses: {
                    200: { description: "Usuário removido" }
                }
            }
        },

        "/usuarios/login": {
            post: {
                tags: ["Usuários"],
                summary: "Login",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Login_Usuario" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Resposta_Login" }
                            }
                        }
                    }
                }
            }
        },

        "/servicos": {
            get: {
                tags: ["Serviços"],
                summary: "Listar serviços",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "Serviços listados",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Listar_Servicos" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Serviços"],
                summary: "Cadastrar serviço",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Cadastrar_Servico" }
                        }
                    }
                },
                responses: {
                    201: { description: "Serviço cadastrado" }
                }
            }
        },

        "/servicos/{id_servico}": {
            put: {
                tags: ["Serviços"],
                summary: "Atualizar serviço",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_servico",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Servico" }
                        }
                    }
                },
                responses: {
                    200: { description: "Serviço atualizado" }
                }
            },
            delete: {
                tags: ["Serviços"],
                summary: "Remover serviço",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_servico",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                responses: {
                    200: { description: "Serviço removido" }
                }
            }
        },

        "/agendamentos": {
            get: {
                tags: ["Agendamentos"],
                summary: "Listar agendamentos",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "Agendamentos listados",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Listar_Agendamentos" }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Agendamentos"],
                summary: "Criar agendamento",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Cadastrar_Agendamento" }
                        }
                    }
                },
                responses: {
                    201: { description: "Agendamento criado" }
                }
            }
        },

        "/agendamentos/{id_agendamento}": {
            put: {
                tags: ["Agendamentos"],
                summary: "Atualizar status do agendamento",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_agendamento",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Agendamento" }
                        }
                    }
                },
                responses: {
                    200: { description: "Agendamento atualizado" }
                }
            },
            delete: {
                tags: ["Agendamentos"],
                summary: "Cancelar agendamento",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_agendamento",
                        in: "path",
                        required: true,
                        schema: { type: "integer", example: 1 }
                    }
                ],
                responses: {
                    200: { description: "Agendamento cancelado" }
                }
            }
        },
        "/agendamentos/agendar": {
            post: {
                tags: ["Agendamentos"],
                summary: "Agendar compromisso único",
                security: [{ bearerAuth: [] }],
                description: "Esta rota verifica se o usuario possui um registro para a mesma data",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: '#/components/schemas/Cadastrar_Agendamento' }
                        }
                    }
                },
                responses: { 201: { description: "agendamento realizado com sucesso!" } }
            }
        }
    },

    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Insira o token JWT obtido no login'
            }
        },
        schemas: {

            Listar_Usuarios: {
                type: "object",
                properties: {
                    id_usuario: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Pietra Ferreira" },
                    email: { type: "string", example: "pietra@email.com" },
                    tipo: { type: "string", example: "cliente" }
                }
            },

            Cadastrar_Usuario: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Pietra Ferreira" },
                    email: { type: "string", example: "pietra@email.com" },
                    senha: { type: "string", example: "123456" },
                    tipo: { type: "string", example: "cliente" }
                }
            },

            Atualizar_Usuario: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Pietra Ferreira" },
                    email: { type: "string", example: "pietra@email.com" },
                    senha: { type: "string", example: "123456" },
                    tipo: { type: "string" }
                }
            },

            Listar_Servicos: {
                type: "object",
                properties: {
                    id_servico: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Corte" },
                    preco: { type: "number", example: 35.00 },
                    descricao: { type: "string", example: "Corte Low Fade" }
                }
            },

            Cadastrar_Servico: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Corte" },
                    preco: { type: "number", example: 35.00 },
                    descricao: { type: "string", example: "Corte Low Fade" }
                }
            },

                Atualizar_Servico: {
                type: "object",
                properties: {
                    nome: { type: "string", example: "Corte" },
                    preco: { type: "number", example: 35.00 },
                    descricao: { type: "string", example: "Corte Low Fade" }
                }
            },

            Listar_Agendamentos: {
                type: "object",
                properties: {
                    id_agendamento: { type: "integer", example: 1 },
                    id_cliente: { type: "integer", example: 1 },
                    id_servico: { type: "integer", example: 1 },
                    data_hora: { type: "string", example: "2026-05-05 14:00" },
                    status: { type: "string", example: "confirmado" }
                }
            },

            Cadastrar_Agendamento: {
                type: "object",
                properties: {
                    id_cliente: { type: "integer", example: 1 },
                    id_servico: { type: "integer", example: 1 },
                    data_hora: { type: "string", example: "2026-05-05 14:00" }
                }
            },

            Atualizar_Agendamento: {
                type: "object",
                properties: {
                    id_cliente: { type: "integer", example: 1 },
                    id_servico: { type: "integer", example: 1 },
                    data_hora: { type: "string", example: "2026-05-05 14:00" },
                    status: { type: "string", example: "confirmado" }
                }
            },

            Login_Usuario: {
                type: "object",
                properties: {
                    email: { type: "string", example: "pietra@email.com" },
                    senha: { type: "string", example: "123456" }
                }
            },

            Resposta_Login: {
                type: "object",
                properties: {
                    message: { type: "string", example: "Login realizado com sucesso" },
                    token: { type: "string",
                        description: "Token JWT gerado",
                        example: "jdfkjdfkjdfkjdfkjdfk"
                    },
                    usuario: {
                        type: "object",
                        properties: {
                            id_usuario: { type: "integer" },
                            nome: { type: "string" },
                            email: { type: "string" }
                        }
                    }
                }
            }
        }
    }
};

export default documentacao;