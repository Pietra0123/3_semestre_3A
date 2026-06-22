CREATE TABLE quiz (
    id_quiz SERIAL PRIMARY KEY,
    tema VARCHAR(100) NOT NULL,
    perguntas VARCHAR(200) NOT NULL,
	quiz_url TEXT NOT NULL,
    opcao_01 VARCHAR(100) NOT NULL,
    opcao_02 VARCHAR(100) NOT NULL,
    opcao_03 VARCHAR(100) NOT NULL,
    opcao_04 VARCHAR(100) NOT NULL,
    resposta_correta VARCHAR(100) NOT NULL
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual é a capital do Brasil?',
    'https://cdn.pixabay.com/photo/2015/11/03/14/28/brazil-1020924_1280.png',
    'Brasília',
    'São Paulo',
    'Rio de Janeiro',
    'Salvador',
    'Brasília'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual é o maior planeta do Sistema Solar?',
    'https://s1.significados.com/foto/sistema-solar-og.jpg',
    'Terra',
    'Marte',
    'Júpiter',
    'Saturno',
    'Júpiter'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Quem pintou a Mona Lisa?',
    'https://tse1.mm.bing.net/th/id/OIP.lAybeFrEKEeZDk9LWqDWfwHaFR?rs=1&pid=ImgDetMain&o=7&rm=3',
    'Pablo Picasso',
    'Leonardo da Vinci',
    'Vincent van Gogh',
    'Michelangelo',
    'Leonardo da Vinci'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual é o elemento químico representado pela letra O?',
    'https://cdn.prod.website-files.com/62719646d2b2c958183d39b7/632e3c66d364457597f81bde_pH-levels-in-urine.webp',
    'Ouro',
    'Oxigênio',
    'Prata',
    'Carbono',
    'Oxigênio'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Em que ano o homem chegou à Lua?',
    'https://img.freepik.com/fotos-premium/astronauta-hace-caminata-espacial-mientras-trabaja-estacion-espacial_31965-10890.jpg',
    '1965',
    '1967',
    '1969',
    '1971',
    '1969'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual é o maior oceano da Terra?',
    'https://tse4.mm.bing.net/th/id/OIP.M1SgWGo1hSZjn7eGP7Z9zgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    'Atlântico',
    'Índico',
    'Ártico',
    'Pacífico',
    'Pacífico'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual país é conhecido como Terra do Sol Nascente?',
    'https://png.pngtree.com/background/20230522/original/pngtree-image-of-earth-with-the-continents-picture-image_2690904.jpg',
    'China',
    'Coreia do Sul',
    'Japão',
    'Tailândia',
    'Japão'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual é a montanha mais alta do mundo?',
    'https://tse3.mm.bing.net/th/id/OIP.hz7otFQ90cDwjG5sa-KLFwHaEo?rs=1&pid=ImgDetMain&o=7&rm=3',
    'K2',
    'Monte Everest',
    'Aconcágua',
    'Kilimanjaro',
    'Monte Everest'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Quem escreveu Dom Casmurro?',
    'https://tse2.mm.bing.net/th/id/OIP.rx8BK-kQBrKhKU18sfRMPAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
    'José de Alencar',
    'Machado de Assis',
    'Clarice Lispector',
    'Monteiro Lobato',
    'Machado de Assis'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual cientista formulou a Teoria da Relatividade?',
    'https://ogimg.infoglobo.com.br/in/23798290-ea7-490/FT1086A/652/GettyImages-56209807-1.jpg',
    'Isaac Newton',
    'Galileu Galilei',
    'Albert Einstein',
    'Nikola Tesla',
    'Albert Einstein'
);
insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Ciência',
    'Qual é o único mamífero capaz de voar?',
    'https://faunanews.com.br/wp-content/uploads/2025/02/cheia-amazonia-Miguel-Monteiro-Instituto-Mamiraua.webp',
    'Esquilo-voador',
    'Morcego',
    'Coruja',
    'Pinguim',
    'Morcego'
);
insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Conhecimento Geral',
    'Qual é o elemento químico com símbolo W?',
    'https://pt.quizur.com/_image?href=https://dev-beta.quizur.com/storage/v1/object/public//imagens//20086288/5a1a3cbb-e13e-4b33-9b42-0def3641ce62.png&w=600&h=600&f=webp',
    'Tungstênio',
    'Tálio',
    'Titânio',
    'Vanádio',
    'Tungstênio'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'História',
    'Em que ano ocorreu a queda do Muro de Berlim?',
    'https://2.bp.blogspot.com/-zRhXssVNakw/WdhLSQkpgzI/AAAAAAAAOS4/kES4T1c6vaIzIaQ2gJAlR2BSLdUM99O7gCLcBGAs/s1600/The_story_of_Berlin_Wall%2B%252820%2529.jpg',
    '1987',
    '1988',
    '1989',
    '1991',
    '1989'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Geografia',
    'Qual é a capital da Mongólia?',
    'https://tse1.mm.bing.net/th/id/OIP.9KKnP7OrYNq9dtcmHsKpJwHaFX?rs=1&pid=ImgDetMain&o=7&rm=3',
    'Astana',
    'Ulan Bator',
    'Tashkent',
    'Bishkek',
    'Ulan Bator'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Astronomia',
    'Qual é a maior lua de Saturno?',
    'https://tse2.mm.bing.net/th/id/OIP.n2mXdhmYAJZatqNyFhuk4wHaE3?rs=1&pid=ImgDetMain&o=7&rm=3',
    'Europa',
    'Titã',
    'Io',
    'Calisto',
    'Titã'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Literatura',
    'Quem escreveu "Os Irmãos Karamázov"?',
    'https://tse4.mm.bing.net/th/id/OIP.SHFHfi37EUL6fbBriTBLGAHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3',
    'Tolstói',
    'Tchekhov',
    'Dostoiévski',
    'Górki',
    'Dostoiévski'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Matemática',
    'Qual é o único número primo par?',
    'https://tse3.mm.bing.net/th/id/OIP.djqT4f3emowe1ji9HS5EvgHaEp?rs=1&pid=ImgDetMain&o=7&rm=3',
    '0',
    '1',
    '2',
    '4',
    '2'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Ciência',
    'Qual cientista propôs as três leis do movimento?',
    'https://img.freepik.com/fotos-premium/weltwissenschaftstag-forschungszusammensetzung_636537-21314.jpg',
    'Einstein',
    'Newton',
    'Galileu',
    'Kepler',
    'Newton'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Tecnologia',
    'Qual empresa desenvolveu a linguagem de programação Go?',
    'https://www.pickl.ai/blog/wp-content/uploads/2023/11/image4-1.jpg',
    'Microsoft',
    'Meta',
    'Google',
    'Oracle',
    'Google'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'História',
    'Quem foi o imperador francês derrotado na Batalha de Waterloo?',
    'https://th.bing.com/th/id/R.b9ffa5bc088c6f366d154917a84997f7?rik=iDRQvD0ujoV4lw&riu=http%3a%2f%2fwww.souzaaranhamachado.com.br%2fwp-content%2fuploads%2f2022%2f03%2fHist%c3%b3ria.jpg&ehk=vBXIuWNcZxuRfyhps5A3gjgq0UPtKsZRKmWYhMOAVc4%3d&risl=&pid=ImgRaw&r=0',
    'Luís XVI',
    'Napoleão Bonaparte',
    'Carlos Magno',
    'Luís XIV',
    'Napoleão Bonaparte'
);

insert into quiz (
    tema,
    perguntas,
    quiz_url,
    opcao_01,
    opcao_02,
    opcao_03,
    opcao_04,
    resposta_correta
)
values(
    'Geografia',
    'Qual é o país com mais fusos horários no mundo?',
    'https://files.agro20.com.br/uploads/2019/11/Recursos-1-1024x576.jpg',
    'Rússia',
    'Estados Unidos',
    'França',
    'China',
    'França'

	select * from quiz
);
