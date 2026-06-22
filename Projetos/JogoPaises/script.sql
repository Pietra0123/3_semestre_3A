CREATE TABLE QUESTOES (
id_questao SERIAL PRIMARY KEY,
foto TEXT NOT NULL ,
opcao1 VARCHAR(100) NOT NULL,
opcao2 VARCHAR(100) NOT NULL,
opcao3 VARCHAR (100) NOT NULL,
opcao4 VARCHAR(100) NOT NULL,
resposta_correto VARCHAR (100) NOT NULL
);

insert into QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto) 
values(
'https://assets-global.website-files.com/60ff690cd7b0537edb99a29a/63167908e5625c87146b50a5_O%20significado%20das%20cores%20da%20bandeira%20do%20Brasil.webp',
'Brasil', 
'Argentina', 
'Uruguai',
'Chile', 
'Brasil');
values(
'https://tse2.mm.bing.net/th/id/OIP.tD9rYFKeVImGkgAuiewYOQHaDw?rs=1&pid=ImgDetMain&o=7&rm=3',
'Canadá',
'Estados Unidos',
'México',
'Japão',
'Canadá'
);
insert into QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto) 
values(
'https://tse3.mm.bing.net/th/id/OIP.WRp0F8deW12R_9RRzHp84AHaEc?rs=1&pid=ImgDetMain&o=7&rm=3',
'Alemanha',
'França',
'Itália',
'Espanha',
'Alemanha'
);
insert into QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto) 
values(
'https://tse4.mm.bing.net/th/id/OIP.es6fxUyT2lrn6Von-_dzAgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
'Austrália',
'Nova Zelândia',
'Fiji',
'Papua-Nova Guiné',
'Austrália'
);


INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://th.bing.com/th/id/OIP.vO7-03iulIBMkh7NbreD7AHaD5?w=325&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
'Canadá',
'Estados Unidos',
'México',
'Cuba',
'Estados Unidos'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://tse2.mm.bing.net/th/id/OIP.ZP6LMxuexqgh1cLotR-3twHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
'Alemanha',
'Itália',
'França',
'Espanha',
'França'
);


INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://3.bp.blogspot.com/-zDttw1SCy54/WoDg4UH3GZI/AAAAAAAAOaU/oyY8RkpuszsU2m4PaGNzhv96Sv9m8ohVwCLcBGAs/s640/IMAGEM%2B1892%2B-%2BBANDEIRA%2BDO%2BJAP%25C3%2583O%2B-%2BO%2BBLOG%2BDO%2BMESTRE.jpg',
'China',
'Japão',
'Coreia do Sul',
'Tailândia',
'Japão'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://th.bing.com/th/id/OIP.w8nLdl-ydEyH9Ft43K1W1wHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
'Polônia',
'Rússia',
'Suécia',
'Ucrânia',
'Rússia'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://pixnio.com/free-images/flags-of-the-world/flag-of-south-africa-725x441.jpg',
'Nigéria',
'Quênia',
'África do Sul',
'Egito',
'África do Sul'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://th.bing.com/th/id/OIP.IWbNb9lBez8fkE9mWOtFigHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
'Nepal',
'Bangladesh',
'Paquistão',
'Índia',
'Índia'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://img.freepik.com/vetores-premium/bandeira-nacional-do-mexico-cores-oficiais-e-proporcoes-vector-ilustracao-eps-10-vector_689387-111.jpg',
'México',
'Argentina',
'Peru',
'Colômbia',
'México'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://th.bing.com/th/id/R.db05f3cf25b092b77b519fa105929075?rik=fmh1SjgtlmEG%2fw&riu=http%3a%2f%2fgeo5.net%2fimagens%2fbandeira-da-polonia-2000px.png&ehk=d1%2fd5i%2ffhvDQU%2bCrMJEE%2f61r2G%2f8EPAzw5xOVx0MgGM%3d&risl=&pid=ImgRaw&r=0',
'Áustria',
'Polônia',
'Hungria',
'Tchéquia',
'Polônia'
);

INSERT INTO QUESTOES (foto, opcao1, opcao2, opcao3, opcao4, resposta_correto)
VALUES (
'https://th.bing.com/th/id/R.0959a792396705e9b0ffd80c00a22d9f?rik=LRtWkf2QCFo8uw&riu=http%3a%2f%2fgeo5.net%2fimagens%2fbandeira-da-espanha-2000px.png&ehk=2GnSSlEwCNcyIYSRnxb3SOplwz9YOZOLMuHGeHIS8pA%3d&risl=&pid=ImgRaw&r=0',
'Portugal',
'Itália',
'Espanha',
'França',
'Espanha'
);
select * from QUESTOES

