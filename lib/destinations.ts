export interface Destination {
  slug: string;
  name: string;
  country: string;
  continent: string;
  continentSlug: string;
  image: string;
  description: string;
  shortDescription: string;
  attractions: string[];
  gastronomy: string[];
  accommodation: string[];
  tips: string[];
  mapQuery: string;
  gallery: string[];
}

export const destinations: Destination[] = [
  // Brasil
  {
    slug: "olimpia",
    name: "Olímpia",
    country: "Brasil",
    continent: "Brasil",
    continentSlug: "brasil",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&auto=format&fit=crop",
    description: "Olímpia é conhecida como a capital nacional do folclore e abriga alguns dos maiores parques aquáticos da América Latina. A cidade paulista atrai milhões de turistas anualmente com suas águas termais naturais e infraestrutura de lazer de primeira qualidade.",
    shortDescription: "Capital do folclore e dos parques aquáticos termais.",
    attractions: [
      "Thermas dos Laranjais",
      "Hot Beach Olímpia",
      "Museu de História e Folclore",
      "Recinto de Exposições",
      "Vale dos Dinossauros"
    ],
    gastronomy: [
      "Churrasco brasileiro tradicional",
      "Comida caipira paulista",
      "Doces regionais",
      "Frutas tropicais frescas"
    ],
    accommodation: [
      "Resorts com acesso aos parques",
      "Hotéis com piscinas termais",
      "Pousadas familiares",
      "Apartamentos para temporada"
    ],
    tips: [
      "Visite durante a semana para evitar filas",
      "Leve protetor solar e chapéu",
      "Reserve hospedagem com antecedência na alta temporada",
      "Experimente as fontes termais naturais"
    ],
    mapQuery: "Olímpia+SP+Brasil",
    gallery: [
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "barretos",
    name: "Barretos",
    country: "Brasil",
    continent: "Brasil",
    continentSlug: "brasil",
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1200&auto=format&fit=crop",
    description: "Barretos é mundialmente famosa pela Festa do Peão de Boiadeiro, o maior rodeio das Américas. A cidade paulista respira cultura country e oferece uma experiência única da vida rural brasileira.",
    shortDescription: "Capital do rodeio e da cultura country.",
    attractions: [
      "Festa do Peão de Boiadeiro",
      "Parque do Peão",
      "Museu do Peão",
      "Barretos Country Acquapark",
      "Estância Alto Alegre"
    ],
    gastronomy: [
      "Churrasco no estilo country",
      "Costela fogo de chão",
      "Arroz carreteiro",
      "Paçoca de carne seca"
    ],
    accommodation: [
      "Hotéis fazenda",
      "Pousadas rurais",
      "Camping durante a festa",
      "Hotéis no centro"
    ],
    tips: [
      "Reserve com meses de antecedência para a Festa do Peão",
      "Use botas e chapéu para entrar no clima",
      "Visite fora da temporada para preços melhores",
      "Conheça as fazendas da região"
    ],
    mapQuery: "Barretos+SP+Brasil",
    gallery: [
      "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516550135131-fe3dcb0bedc7?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "sao-jose-do-rio-preto",
    name: "São José do Rio Preto",
    country: "Brasil",
    continent: "Brasil",
    continentSlug: "brasil",
    image: "https://images.unsplash.com/photo-1519121785383-3229633bb75b?w=1200&auto=format&fit=crop",
    description: "São José do Rio Preto é um importante polo econômico e cultural do interior paulista. A cidade oferece excelente infraestrutura, gastronomia diversificada e opções de lazer para toda a família.",
    shortDescription: "Polo econômico e cultural do noroeste paulista.",
    attractions: [
      "Represa Municipal",
      "Shopping Iguatemi",
      "Bosque Municipal",
      "Teatro Municipal",
      "Parque da Represa"
    ],
    gastronomy: [
      "Restaurantes de alta gastronomia",
      "Culinária japonesa",
      "Churrascarias tradicionais",
      "Cafeterias artesanais"
    ],
    accommodation: [
      "Hotéis executivos",
      "Flats e aparthotéis",
      "Pousadas charmosas",
      "Hotéis econômicos"
    ],
    tips: [
      "Aproveite a vida noturna local",
      "Visite o centro histórico",
      "Faça compras nos shoppings",
      "Experimente a gastronomia local"
    ],
    mapQuery: "São+José+do+Rio+Preto+SP+Brasil",
    gallery: [
      "https://images.unsplash.com/photo-1519121785383-3229633bb75b?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "ribeirao-preto",
    name: "Ribeirão Preto",
    country: "Brasil",
    continent: "Brasil",
    continentSlug: "brasil",
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200&auto=format&fit=crop",
    description: "Ribeirão Preto é conhecida como a Califórnia Brasileira, sendo um dos maiores produtores de cerveja artesanal do país. A cidade oferece cultura, gastronomia e entretenimento de alto nível.",
    shortDescription: "A Califórnia Brasileira e capital da cerveja artesanal.",
    attractions: [
      "Parque Prefeito Luiz Roberto Jábali",
      "Shopping Santa Úrsula",
      "Theatro Pedro II",
      "Bosque e Zoológico Municipal",
      "Cervejarias artesanais"
    ],
    gastronomy: [
      "Cervejas artesanais premiadas",
      "Culinária italiana",
      "Churrascarias",
      "Restaurantes contemporâneos"
    ],
    accommodation: [
      "Hotéis de luxo",
      "Hotéis executivos",
      "Pousadas",
      "Airbnb"
    ],
    tips: [
      "Faça um roteiro de cervejarias",
      "Visite o centro histórico",
      "Aproveite os parques da cidade",
      "Conheça o theatro Pedro II"
    ],
    mapQuery: "Ribeirão+Preto+SP+Brasil",
    gallery: [
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop"
    ]
  },

  // América do Sul
  {
    slug: "buenos-aires",
    name: "Buenos Aires",
    country: "Argentina",
    continent: "América do Sul",
    continentSlug: "america-do-sul",
    image: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=1200&auto=format&fit=crop",
    description: "Buenos Aires é uma cidade vibrante que mistura influências europeias com a paixão latina. Capital do tango, oferece arquitetura deslumbrante, gastronomia de classe mundial e uma vida cultural intensa.",
    shortDescription: "A Paris da América do Sul, capital do tango.",
    attractions: [
      "La Boca e Caminito",
      "Teatro Colón",
      "Cemitério da Recoleta",
      "Puerto Madero",
      "Plaza de Mayo"
    ],
    gastronomy: [
      "Asado argentino",
      "Empanadas",
      "Alfajores",
      "Vinho Malbec",
      "Dulce de leche"
    ],
    accommodation: [
      "Hotéis boutique em Palermo",
      "Hotéis clássicos na Recoleta",
      "Hostels em San Telmo",
      "Apartamentos no centro"
    ],
    tips: [
      "Assista a um show de tango",
      "Visite no outono para clima agradável",
      "Explore os bairros a pé",
      "Prove o choripán nos parques"
    ],
    mapQuery: "Buenos+Aires+Argentina",
    gallery: [
      "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612294037637-ec328d0e075e?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "santiago",
    name: "Santiago",
    country: "Chile",
    continent: "América do Sul",
    continentSlug: "america-do-sul",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&auto=format&fit=crop",
    description: "Santiago é uma metrópole moderna cercada pelos Andes. A capital chilena oferece uma combinação única de vida urbana, vinícolas de classe mundial e acesso fácil a estações de esqui.",
    shortDescription: "Metrópole moderna aos pés dos Andes.",
    attractions: [
      "Cerro San Cristóbal",
      "Mercado Central",
      "Bairro Bellavista",
      "Palacio de La Moneda",
      "Valle Nevado (esqui)"
    ],
    gastronomy: [
      "Ceviche chileno",
      "Pastel de choclo",
      "Vinhos do Vale do Maipo",
      "Empanadas de pino"
    ],
    accommodation: [
      "Hotéis em Providencia",
      "Boutiques em Lastarria",
      "Hotéis executivos",
      "Apartamentos turísticos"
    ],
    tips: [
      "Visite as vinícolas do vale central",
      "Suba o Cerro San Cristóbal de funicular",
      "Reserve passeios aos Andes",
      "Experimente o terremoto (drink típico)"
    ],
    mapQuery: "Santiago+Chile",
    gallery: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547995886-6dc09384c6e6?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494949360228-4e9bde560065?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "montevideu",
    name: "Montevidéu",
    country: "Uruguai",
    continent: "América do Sul",
    continentSlug: "america-do-sul",
    image: "https://images.unsplash.com/photo-1599413987323-b2b8c0d7d9c8?w=1200&auto=format&fit=crop",
    description: "Montevidéu é uma cidade tranquila e charmosa à beira do Rio da Prata. A capital uruguaia oferece uma mistura de praias urbanas, mercados tradicionais e uma vida cultural rica.",
    shortDescription: "Charme e tranquilidade à beira do Rio da Prata.",
    attractions: [
      "Ciudad Vieja",
      "Mercado del Puerto",
      "Rambla de Montevideo",
      "Pocitos Beach",
      "Teatro Solís"
    ],
    gastronomy: [
      "Chivito (sanduíche tradicional)",
      "Asado uruguaio",
      "Medio y medio",
      "Dulce de leche"
    ],
    accommodation: [
      "Hotéis na Ciudad Vieja",
      "Apartamentos em Pocitos",
      "Hotéis na Rambla",
      "Hostels no centro"
    ],
    tips: [
      "Caminhe pela Rambla ao entardecer",
      "Visite o Mercado del Puerto no fim de semana",
      "Faça um bate-volta a Colonia del Sacramento",
      "Experimente o mate como os locais"
    ],
    mapQuery: "Montevideo+Uruguay",
    gallery: [
      "https://images.unsplash.com/photo-1599413987323-b2b8c0d7d9c8?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584646098378-0874589d76b1?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591017403286-fd8493524e1e?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "cusco",
    name: "Cusco",
    country: "Peru",
    continent: "América do Sul",
    continentSlug: "america-do-sul",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1200&auto=format&fit=crop",
    description: "Cusco foi a capital do Império Inca e é hoje uma das cidades mais fascinantes do mundo. Portal para Machu Picchu, oferece uma rica mistura de história pré-colombiana e colonial.",
    shortDescription: "Antiga capital Inca e portal para Machu Picchu.",
    attractions: [
      "Machu Picchu",
      "Plaza de Armas",
      "Sacsayhuamán",
      "Vale Sagrado",
      "Bairro de San Blas"
    ],
    gastronomy: [
      "Ceviche peruano",
      "Lomo saltado",
      "Cuy (porquinho-da-índia)",
      "Pisco sour"
    ],
    accommodation: [
      "Hotéis coloniais no centro",
      "Boutiques em San Blas",
      "Lodges no Vale Sagrado",
      "Hostels para mochileiros"
    ],
    tips: [
      "Passe 2 dias aclimatando à altitude",
      "Reserve Machu Picchu com antecedência",
      "Tome chá de coca para altitude",
      "Visite a cidade antes do Vale Sagrado"
    ],
    mapQuery: "Cusco+Peru",
    gallery: [
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=800&auto=format&fit=crop"
    ]
  },

  // Europa
  {
    slug: "lisboa",
    name: "Lisboa",
    country: "Portugal",
    continent: "Europa",
    continentSlug: "europa",
    image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=1200&auto=format&fit=crop",
    description: "Lisboa é uma cidade de colinas, azulejos e luz dourada. A capital portuguesa encanta com sua história marítima, bairros tradicionais, gastronomia excepcional e uma vibrante cena cultural.",
    shortDescription: "Cidade de luz, azulejos e tradição marítima.",
    attractions: [
      "Torre de Belém",
      "Mosteiro dos Jerónimos",
      "Bairro de Alfama",
      "Elevador de Santa Justa",
      "Oceanário de Lisboa"
    ],
    gastronomy: [
      "Pastéis de Belém",
      "Bacalhau à brás",
      "Sardinhas grelhadas",
      "Vinho verde",
      "Ginjinha"
    ],
    accommodation: [
      "Hotéis boutique em Alfama",
      "Hotéis no Chiado",
      "Apartamentos na Baixa",
      "Pousadas tradicionais"
    ],
    tips: [
      "Use calçado confortável para as colinas",
      "Ande de eléctrico 28",
      "Visite Sintra em um bate-volta",
      "Assista a um show de fado"
    ],
    mapQuery: "Lisboa+Portugal",
    gallery: [
      "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "barcelona",
    name: "Barcelona",
    country: "Espanha",
    continent: "Europa",
    continentSlug: "europa",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200&auto=format&fit=crop",
    description: "Barcelona é uma cidade vibrante que combina praias mediterrâneas, arquitetura de Gaudí, gastronomia catalã e uma vida noturna animada. A capital da Catalunha é um destino imperdível.",
    shortDescription: "Arte, praias e a magia de Gaudí.",
    attractions: [
      "Sagrada Família",
      "Park Güell",
      "La Rambla",
      "Bairro Gótico",
      "Praia de Barceloneta"
    ],
    gastronomy: [
      "Tapas variadas",
      "Paella catalã",
      "Crema catalana",
      "Cava",
      "Pa amb tomàquet"
    ],
    accommodation: [
      "Hotéis no Eixample",
      "Apartamentos no Gótico",
      "Hotéis na Barceloneta",
      "Boutiques em Gràcia"
    ],
    tips: [
      "Compre ingressos antecipados para Sagrada Família",
      "Evite turistas nas Ramblas",
      "Visite Montjuïc ao entardecer",
      "Explore os mercados locais"
    ],
    mapQuery: "Barcelona+Espanha",
    gallery: [
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "roma",
    name: "Roma",
    country: "Itália",
    continent: "Europa",
    continentSlug: "europa",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&auto=format&fit=crop",
    description: "Roma é um museu a céu aberto onde cada esquina revela milhares de anos de história. A Cidade Eterna oferece ruínas antigas, arte renascentista, culinária divina e um charme incomparável.",
    shortDescription: "A Cidade Eterna com milhares de anos de história.",
    attractions: [
      "Coliseu",
      "Vaticano e Capela Sistina",
      "Fontana di Trevi",
      "Panteão",
      "Fórum Romano"
    ],
    gastronomy: [
      "Carbonara autêntica",
      "Cacio e pepe",
      "Gelato artesanal",
      "Pizza al taglio",
      "Supplì"
    ],
    accommodation: [
      "Hotéis no Centro Storico",
      "Apartamentos em Trastevere",
      "Hotéis próximos ao Vaticano",
      "Boutiques em Monti"
    ],
    tips: [
      "Visite o Coliseu logo de manhã",
      "Reserve o Vaticano com antecedência",
      "Jogue uma moeda na Fontana di Trevi",
      "Evite restaurantes muito turísticos"
    ],
    mapQuery: "Roma+Itália",
    gallery: [
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "paris",
    name: "Paris",
    country: "França",
    continent: "Europa",
    continentSlug: "europa",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&auto=format&fit=crop",
    description: "Paris é sinônimo de romance, arte e elegância. A Cidade Luz encanta com seus boulevards, museus de classe mundial, cafés charmosos e uma arquitetura que inspira sonhos.",
    shortDescription: "A Cidade Luz, capital do romance e da arte.",
    attractions: [
      "Torre Eiffel",
      "Museu do Louvre",
      "Champs-Élysées",
      "Montmartre e Sacré-Cœur",
      "Notre-Dame"
    ],
    gastronomy: [
      "Croissants e pain au chocolat",
      "Macarons",
      "Coq au vin",
      "Queijos franceses",
      "Vinhos de Bordeaux"
    ],
    accommodation: [
      "Hotéis no Marais",
      "Apartamentos em Saint-Germain",
      "Hotéis próximos à Torre Eiffel",
      "Boutiques em Montmartre"
    ],
    tips: [
      "Suba a Torre Eiffel ao entardecer",
      "Reserve o Louvre para um dia inteiro",
      "Passeie pelo Rio Sena",
      "Explore os cafés de Saint-Germain"
    ],
    mapQuery: "Paris+França",
    gallery: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?w=800&auto=format&fit=crop"
    ]
  },

  // África
  {
    slug: "marrakech",
    name: "Marrakech",
    country: "Marrocos",
    continent: "África",
    continentSlug: "africa",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1200&auto=format&fit=crop",
    description: "Marrakech é uma explosão de cores, aromas e sons. A cidade vermelha marroquina oferece medinas labirínticas, palácios exuberantes, jardins paradisíacos e uma cultura fascinante.",
    shortDescription: "A cidade vermelha de cores e aromas intensos.",
    attractions: [
      "Praça Jemaa el-Fna",
      "Jardins Majorelle",
      "Palácio Bahia",
      "Medina e souks",
      "Mesquita Koutoubia"
    ],
    gastronomy: [
      "Tagine de cordeiro",
      "Couscous tradicional",
      "Chá de menta",
      "Pastilla",
      "Harira"
    ],
    accommodation: [
      "Riads tradicionais na Medina",
      "Hotéis de luxo em Hivernage",
      "Resorts com piscina",
      "Hospedagens boutique"
    ],
    tips: [
      "Negocie sempre nos souks",
      "Visite na primavera ou outono",
      "Reserve um riad com terraço",
      "Faça um passeio ao deserto do Saara"
    ],
    mapQuery: "Marrakech+Marrocos",
    gallery: [
      "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545041398-a0e0a56023c6?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "cairo",
    name: "Cairo",
    country: "Egito",
    continent: "África",
    continentSlug: "africa",
    image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=1200&auto=format&fit=crop",
    description: "Cairo é a porta de entrada para as maravilhas do Egito Antigo. A maior cidade do mundo árabe oferece as Pirâmides de Gizé, o Museu Egípcio e uma cultura milenar fascinante.",
    shortDescription: "Portal para as maravilhas do Egito Antigo.",
    attractions: [
      "Pirâmides de Gizé",
      "Grande Esfinge",
      "Museu Egípcio",
      "Khan el-Khalili (bazar)",
      "Mesquita de Muhammad Ali"
    ],
    gastronomy: [
      "Koshari (prato nacional)",
      "Falafel egípcio",
      "Ful medames",
      "Shawarma",
      "Chá de hibisco"
    ],
    accommodation: [
      "Hotéis com vista para as pirâmides",
      "Hotéis de luxo no Nilo",
      "Hospedagens no centro",
      "Resorts em Gizé"
    ],
    tips: [
      "Visite as pirâmides ao nascer do sol",
      "Contrate guia credenciado",
      "Leve roupas que cubram ombros e joelhos",
      "Beba apenas água engarrafada"
    ],
    mapQuery: "Cairo+Egito",
    gallery: [
      "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "cidade-do-cabo",
    name: "Cidade do Cabo",
    country: "África do Sul",
    continent: "África",
    continentSlug: "africa",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200&auto=format&fit=crop",
    description: "A Cidade do Cabo é uma das cidades mais bonitas do mundo, onde montanhas encontram o oceano. Oferece paisagens deslumbrantes, vinícolas de classe mundial e uma cultura diversificada.",
    shortDescription: "Onde montanhas encontram o oceano Atlântico.",
    attractions: [
      "Table Mountain",
      "Cabo da Boa Esperança",
      "Robben Island",
      "V&A Waterfront",
      "Boulders Beach (pinguins)"
    ],
    gastronomy: [
      "Bobotie",
      "Biltong",
      "Vinhos de Stellenbosch",
      "Frutos do mar frescos",
      "Braai (churrasco local)"
    ],
    accommodation: [
      "Hotéis no Waterfront",
      "Boutiques em Camps Bay",
      "Vinícolas com hospedagem",
      "Hostels no centro"
    ],
    tips: [
      "Suba a Table Mountain de teleférico",
      "Reserve passeios às vinícolas",
      "Visite os pinguins em Boulders Beach",
      "Dirija pela Chapman's Peak Drive"
    ],
    mapQuery: "Cape+Town+África+do+Sul",
    gallery: [
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&auto=format&fit=crop"
    ]
  },

  // Ásia
  {
    slug: "toquio",
    name: "Tóquio",
    country: "Japão",
    continent: "Ásia",
    continentSlug: "asia",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&auto=format&fit=crop",
    description: "Tóquio é uma metrópole onde tradição e ultramodernidade coexistem harmoniosamente. A capital japonesa oferece templos antigos, tecnologia de ponta, culinária excepcional e uma cultura única.",
    shortDescription: "Metrópole onde tradição encontra o futuro.",
    attractions: [
      "Templo Senso-ji",
      "Shibuya Crossing",
      "Monte Fuji (bate-volta)",
      "Bairro de Harajuku",
      "Palácio Imperial"
    ],
    gastronomy: [
      "Sushi e sashimi frescos",
      "Ramen autêntico",
      "Tempura",
      "Wagyu beef",
      "Matcha"
    ],
    accommodation: [
      "Hotéis em Shinjuku",
      "Ryokans tradicionais",
      "Cápsulas hotéis",
      "Apartamentos em Shibuya"
    ],
    tips: [
      "Compre o JR Pass antes de viajar",
      "Visite durante a florada das cerejeiras",
      "Respeite as regras de etiqueta locais",
      "Use transporte público"
    ],
    mapQuery: "Tóquio+Japão",
    gallery: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "bangkok",
    name: "Bangkok",
    country: "Tailândia",
    continent: "Ásia",
    continentSlug: "asia",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1200&auto=format&fit=crop",
    description: "Bangkok é uma cidade de contrastes onde templos dourados brilham ao lado de arranha-céus modernos. A capital tailandesa é famosa por sua comida de rua, vida noturna e hospitalidade.",
    shortDescription: "Templos dourados e vida urbana vibrante.",
    attractions: [
      "Grande Palácio",
      "Wat Pho (Buda Reclinado)",
      "Wat Arun",
      "Mercados flutuantes",
      "Khao San Road"
    ],
    gastronomy: [
      "Pad Thai",
      "Tom Yum Goong",
      "Green Curry",
      "Mango sticky rice",
      "Comida de rua"
    ],
    accommodation: [
      "Hotéis em Sukhumvit",
      "Resorts no rio Chao Phraya",
      "Hostels em Khao San",
      "Boutiques em Silom"
    ],
    tips: [
      "Vista-se adequadamente para templos",
      "Experimente a comida de rua",
      "Use o BTS Skytrain",
      "Negocie antes de entrar em tuk-tuks"
    ],
    mapQuery: "Bangkok+Tailândia",
    gallery: [
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonésia",
    continent: "Ásia",
    continentSlug: "asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop",
    description: "Bali é a ilha dos deuses, um paraíso tropical que combina praias paradisíacas, terraços de arroz, templos místicos e uma espiritualidade única. O destino perfeito para relaxar e se reconectar.",
    shortDescription: "A ilha dos deuses com praias e templos místicos.",
    attractions: [
      "Terraços de arroz de Tegallalang",
      "Templo Tanah Lot",
      "Ubud e a floresta dos macacos",
      "Praias de Seminyak",
      "Templo Uluwatu"
    ],
    gastronomy: [
      "Nasi goreng",
      "Babi guling (porco assado)",
      "Satay",
      "Smoothie bowls",
      "Café balinês"
    ],
    accommodation: [
      "Resorts em Seminyak",
      "Villas com piscina em Ubud",
      "Beach clubs em Canggu",
      "Eco-lodges nas montanhas"
    ],
    tips: [
      "Alugue uma scooter para explorar",
      "Visite templos ao nascer do sol",
      "Evite a temporada de monções",
      "Faça uma aula de yoga em Ubud"
    ],
    mapQuery: "Bali+Indonésia",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=800&auto=format&fit=crop"
    ]
  },
  {
    slug: "pequim",
    name: "Pequim",
    country: "China",
    continent: "Ásia",
    continentSlug: "asia",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200&auto=format&fit=crop",
    description: "Pequim é o coração político e cultural da China, onde palácios imperiais e a Grande Muralha contam milhares de anos de história. A capital oferece uma mistura fascinante de antigo e moderno.",
    shortDescription: "Capital milenar com a Grande Muralha.",
    attractions: [
      "Grande Muralha da China",
      "Cidade Proibida",
      "Praça Tiananmen",
      "Templo do Céu",
      "Hutongs tradicionais"
    ],
    gastronomy: [
      "Pato de Pequim",
      "Jiaozi (dumplings)",
      "Zhajiangmian (macarrão)",
      "Hot pot",
      "Chá chinês"
    ],
    accommodation: [
      "Hotéis próximos à Cidade Proibida",
      "Courtyard hotels nos Hutongs",
      "Hotéis de luxo em Sanlitun",
      "Hostels no centro"
    ],
    tips: [
      "Reserve um dia inteiro para a Grande Muralha",
      "Visite a Cidade Proibida de manhã cedo",
      "Baixe um VPN antes de viajar",
      "Experimente o metrô para locomoção"
    ],
    mapQuery: "Pequim+China",
    gallery: [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584648487747-e147d9c2f66a?w=800&auto=format&fit=crop"
    ]
  }
];

export function getDestinationsByContinent(continentSlug: string): Destination[] {
  return destinations.filter((d) => d.continentSlug === continentSlug);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getFeaturedDestinations(): Destination[] {
  // Retorna um destino de cada continente
  const continents = ["brasil", "america-do-sul", "europa", "africa", "asia"];
  return continents.map((continent) => {
    const dests = getDestinationsByContinent(continent);
    return dests[0];
  }).filter(Boolean);
}

export const continents = [
  { slug: "brasil", name: "Brasil", description: "Descubra as maravilhas do nosso país tropical" },
  { slug: "america-do-sul", name: "América do Sul", description: "Explore a diversidade do continente sul-americano" },
  { slug: "europa", name: "Europa", description: "Conheça a história e cultura do velho continente" },
  { slug: "africa", name: "África", description: "Aventure-se pelo continente mais selvagem" },
  { slug: "asia", name: "Ásia", description: "Mergulhe nas tradições milenares do Oriente" },
];
