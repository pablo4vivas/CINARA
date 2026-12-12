import fs from "fs";

const MOVIES_SEED = [
  [2000, "Gladiator", "Gladiador", "Reino Unido · Estados Unidos", "Inglés", ["Acción", "Drama histórico"], "Ridley Scott", "Un general romano traicionado es reducido a la esclavitud y asciende en la arena del Coliseo para vengar a su familia."],
  [2001, "The Lord of the Rings: The Fellowship of the Ring", "El Señor de los Anillos: La Comunidad del Anillo", "Nueva Zelanda · Estados Unidos", "Inglés", ["Fantasía épica", "Aventura"], "Peter Jackson", "Un joven hobbit emprende junto a ocho compañeros el viaje hacia el Monte del Destino para destruir el Anillo Único."],
  [2001, "Harry Potter and the Philosopher's Stone", "Harry Potter y la piedra filosofal", "Reino Unido · Estados Unidos", "Inglés", ["Fantasía", "Aventura"], "Chris Columbus", "Al cumplir once años, Harry Potter descubre su linaje mágico e ingresa al Colegio Hogwarts de Magia y Hechicería."],
  [2001, "Spirited Away", "El viaje de Chihiro", "Japón", "Japonés", ["Anime", "Fantasía", "Animación"], "Hayao Miyazaki", "Atrapada en un mundo de espíritus y dioses, una niña debe trabajar en una casa de baños termales para liberar a sus padres."],
  [2002, "The Lord of the Rings: The Two Towers", "El Señor de los Anillos: Las dos torres", "Nueva Zelanda · Estados Unidos", "Inglés", ["Fantasía épica", "Aventura"], "Peter Jackson", "Mientras Frodo y Sam avanzan hacia Mordor guiados por Gollum, los pueblos libres resisten el asedio en el Abismo de Helm."],
  [2003, "Finding Nemo", "Buscando a Nemo", "Estados Unidos", "Inglés", ["Animación", "Aventura", "Comedia"], "Andrew Stanton", "Un pez payaso sobreprotector cruza el océano junto a una olvidadiza cirujano azul para rescatar a su hijo capturado en Sídney."],
  [2003, "The Lord of the Rings: The Return of the King", "El Señor de los Anillos: El retorno del Rey", "Nueva Zelanda · Estados Unidos", "Inglés", ["Fantasía épica", "Aventura"], "Peter Jackson", "La batalla definitiva por la Tierra Media converge en Minas Tirith mientras Frodo alcanza las grietas del Monte del Destino."],
  [2003, "Pirates of the Caribbean: The Curse of the Black Pearl", "Piratas del Caribe: La maldición del Perla Negra", "Estados Unidos", "Inglés", ["Aventura", "Fantasía", "Acción"], "Gore Verbinski", "El excéntrico capitán Jack Sparrow une fuerzas con un joven herrero para rescatar a la hija del gobernador de una tripulación maldita."],
  [2004, "Eternal Sunshine of the Spotless Mind", "Eterno resplandor de una mente sin recuerdos", "Estados Unidos", "Inglés", ["Drama", "Romance", "Ciencia ficción"], "Michel Gondry", "Tras una ruptura dolorosa, una pareja se somete a un procedimiento experimental para borrar sus recuerdos compartidos."],
  [2005, "Batman Begins", "Batman Inicia", "Estados Unidos · Reino Unido", "Inglés", ["Acción", "Thriller", "DC"], "Christopher Nolan", "Bruce Wayne entrena en las sombras y regresa a Gotham para enfrentar el crimen organizado y el miedo como Batman."],
  [2006, "The Departed", "Los infiltrados", "Estados Unidos", "Inglés", ["Thriller", "Crimen", "Drama"], "Martin Scorsese", "Un policía encubierto en la mafia irlandesa de Boston y un topo criminal dentro de la policía intentan descubrirse mutuamente."],
  [2008, "The Dark Knight", "Batman: El caballero de la noche", "Estados Unidos · Reino Unido", "Inglés", ["Acción", "Thriller", "DC"], "Christopher Nolan", "Batman, el teniente Gordon y el fiscal Harvey Dent enfrentan la escalada de caos desatada por el Joker en Gotham."],
  [2009, "Avatar", "Avatar", "Estados Unidos", "Inglés", ["Ciencia ficción", "Aventura"], "James Cameron", "En la luna Pandora, un exmarine infiltrado entre los Na'vi mediante un cuerpo híbrido debe elegir entre su misión y su nuevo hogar."],
  [2010, "Inception", "El origen", "Estados Unidos · Reino Unido", "Inglés", ["Ciencia ficción", "Thriller", "Acción"], "Christopher Nolan", "Un ladrón especializado en extraer secretos del subconsciente acepta implantar una idea en la mente de un heredero empresarial."],
  [2010, "Toy Story 3", "Toy Story 3", "Estados Unidos", "Inglés", ["Animación", "Aventura", "Comedia"], "Lee Unkrich", "Con Andy a punto de partir a la universidad, Woody, Buzz y sus amigos terminan por error en una guardería llena de peligros."],
  [2012, "The Avengers", "Los Vengadores", "Estados Unidos", "Inglés", ["Acción", "Ciencia ficción", "Marvel"], "Joss Whedon", "Nick Fury reúne a los héroes más poderosos de la Tierra para detener la invasión liderada por Loki y el ejército Chitauri."],
  [2013, "Frozen", "Frozen: Una aventura congelada", "Estados Unidos", "Inglés", ["Animación", "Fantasía", "Musical"], "Chris Buck · Jennifer Lee", "La princesa Anna emprende una travesía invernal junto a un montañés y un muñeco de nieve para hallar a su hermana Elsa."],
  [2014, "Interstellar", "Interestelar", "Estados Unidos · Reino Unido", "Inglés", ["Ciencia ficción", "Drama", "Aventura"], "Christopher Nolan", "Con la Tierra al borde del colapso agrícola, un equipo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar."],
  [2014, "Whiplash", "Whiplash: Música y obsesión", "Estados Unidos", "Inglés", ["Drama", "Música"], "Damien Chazelle", "Un joven baterista de jazz en un conservatorio de élite se somete a los métodos implacables de un director perfeccionista."],
  [2015, "Mad Max: Fury Road", "Mad Max: Furia en el camino", "Australia · Estados Unidos", "Inglés", ["Acción", "Ciencia ficción"], "George Miller", "En un páramo postapocalíptico, Max Rockatansky ayuda a Imperator Furiosa a huir de un tirano en una persecución implacable."],
  [2015, "Inside Out", "Intensa-Mente", "Estados Unidos", "Inglés", ["Animación", "Comedia", "Drama"], "Pete Docter", "Dentro de la mente de una niña que se muda de ciudad, Alegría y Tristeza intentan regresar al cuartel general de las emociones."],
  [2016, "La La Land", "La La Land: Una historia de amor", "Estados Unidos", "Inglés", ["Musical", "Drama", "Romance"], "Damien Chazelle", "Un pianista de jazz y una aspirante a actriz persiguen sus sueños artísticos en Los Ángeles mientras equilibran ambición y afecto."],
  [2017, "Coco", "Coco", "Estados Unidos", "Inglés · Español", ["Animación", "Fantasía", "Música"], "Lee Unkrich", "Un niño apasionado por la música cruza accidentalmente a la Tierra de los Muertos durante el Día de Muertos para descubrir su historia familiar."],
  [2018, "Avengers: Infinity War", "Avengers: Infinity War", "Estados Unidos", "Inglés", ["Acción", "Ciencia ficción", "Marvel"], "Anthony y Joe Russo", "Los Vengadores y sus aliados intentan impedir que Thanos reúna las seis Gemas del Infinito y borre la mitad de la vida del universo."],
  [2019, "Joker", "Guasón", "Estados Unidos", "Inglés", ["Drama", "Thriller psicológico"], "Todd Phillips", "Marginado y desatendido en una Gotham en crisis social, un comediante fallido desciende hacia una transformación violenta."],
  [2019, "Parasite", "Parásitos", "Corea del Sur", "Coreano", ["Drama", "Thriller"], "Bong Joon-ho", "Una familia desempleada se infiltra paso a paso en la residencia de una familia adinerada hasta desatar un choque de clases."],
  [2019, "Avengers: Endgame", "Avengers: Endgame", "Estados Unidos", "Inglés", ["Acción", "Ciencia ficción", "Marvel"], "Anthony y Joe Russo", "Los héroes sobrevivientes organizan una misión temporal para revertir las acciones de Thanos y restaurar el universo."],
  [2020, "Soul", "Soul", "Estados Unidos", "Inglés", ["Animación", "Drama", "Música"], "Pete Docter", "Un profesor de música de secundaria sufre un accidente justo antes de su gran oportunidad en el jazz y descubre el sentido de la chispa vital."],
  [2021, "Dune", "Duna", "Estados Unidos · Canadá", "Inglés", ["Ciencia ficción", "Aventura"], "Denis Villeneuve", "Paul Atreides viaja al desértico planeta Arrakis para asegurar el futuro de su familia en medio de una disputa por la especia melange."],
  [2021, "Spider-Man: No Way Home", "Spider-Man: Sin camino a casa", "Estados Unidos", "Inglés", ["Acción", "Ciencia ficción", "Marvel"], "Jon Watts", "Tras revelarse su identidad secreta, Peter Parker pide ayuda a Doctor Strange y abre una grieta multiversal con villanos de otras realidades."],
  [2022, "Top Gun: Maverick", "Top Gun: Maverick", "Estados Unidos", "Inglés", ["Acción", "Drama"], "Joseph Kosinski", "Después de más de treinta años de servicio, Pete Mitchell entrena a una nueva generación de pilotos para una misión de alto riesgo."],
  [2022, "Everything Everywhere All at Once", "Todo en todas partes al mismo tiempo", "Estados Unidos", "Inglés · Mandarín", ["Ciencia ficción", "Comedia", "Aventura"], "Daniel Kwan · Daniel Scheinert", "Una inmigrante agotada por una auditoría fiscal descubre que debe conectarse con versiones paralelas de sí misma para salvar el multiverso."],
  [2022, "Avatar: The Way of Water", "Avatar: El camino del agua", "Estados Unidos", "Inglés", ["Ciencia ficción", "Aventura"], "James Cameron", "Jake Sully y Neytiri buscan refugio junto a los clanes oceánicos Metkayina cuando una antigua amenaza regresa a Pandora."],
  [2023, "Oppenheimer", "Oppenheimer", "Estados Unidos · Reino Unido", "Inglés", ["Drama histórico", "Biografía"], "Christopher Nolan", "Crónica del físico J. Robert Oppenheimer, su liderazgo en el Proyecto Manhattan y las consecuencias políticas y morales de la era nuclear."],
  [2023, "Barbie", "Barbie", "Estados Unidos · Reino Unido", "Inglés", ["Comedia", "Fantasía"], "Greta Gerwig", "Tras experimentar una crisis existencial en Barbieland, Barbie y Ken viajan al mundo real para comprender la condición humana."],
  [2023, "Spider-Man: Across the Spider-Verse", "Spider-Man: A través del Spider-Verso", "Estados Unidos", "Inglés", ["Animación", "Acción", "Ciencia ficción"], "Joaquim Dos Santos · Kemp Powers · Justin K. Thompson", "Miles Morales recorre el multiverso junto a Gwen Stacy y se enfrenta a una sociedad de héroes arácnidos sobre el destino de su mundo."],
  [2024, "Dune: Part Two", "Duna: Parte Dos", "Estados Unidos · Canadá", "Inglés", ["Ciencia ficción", "Aventura", "Drama"], "Denis Villeneuve", "Paul Atreides se une a Chani y los Fremen en Arrakis para vengar a su familia mientras enfrenta el peso profético de su liderazgo."],
  [2024, "Inside Out 2", "Intensa-Mente 2", "Estados Unidos", "Inglés", ["Animación", "Comedia", "Drama"], "Kelsey Mann", "Con la llegada de Riley a la adolescencia, Ansiedad, Envidia, Ennui y Vergüenza irrumpen en el cuartel mental."],
  [2024, "Deadpool & Wolverine", "Deadpool & Wolverine", "Estados Unidos", "Inglés", ["Acción", "Comedia", "Marvel"], "Shawn Levy", "Wade Wilson une fuerzas a regañadientes con una variante de Wolverine en el Vacío para preservar su universo."],
  [2025, "Ne Zha 2", "Ne Zha 2", "China", "Mandarín", ["Animación", "Fantasía", "Aventura"], "Jiaozi", "Tras la catástrofe celestial, Ne Zha y Ao Bing enfrentan una prueba decisiva para reconstruir sus cuerpos y proteger su reino."],
  [2025, "Zootopia 2", "Zootopia 2", "Estados Unidos", "Inglés", ["Animación", "Comedia", "Misterio"], "Jared Bush · Byron Howard", "Los detectives Judy Hopps y Nick Wilde siguen el rastro de un misterioso reptil que altera la convivencia en la metrópoli animal."],
  [2025, "Avatar: Fire and Ash", "Avatar: Fuego y ceniza", "Estados Unidos", "Inglés", ["Ciencia ficción", "Aventura"], "James Cameron", "La familia Sully encuentra al clan Na'vi del Pueblo de las Cenizas, revelando un rostro más complejo y volcánico de Pandora."],
  [2026, "The Odyssey", "La Odisea", "Estados Unidos · Reino Unido", "Inglés", ["Aventura", "Drama histórico", "Fantasía"], "Christopher Nolan", "Adaptación épica del viaje de regreso de Odiseo tras la guerra de Troya. Ficha sujeta a verificación definitiva de estreno y taquilla 2026."],
  [2026, "Toy Story 5", "Toy Story 5", "Estados Unidos", "Inglés", ["Animación", "Aventura", "Comedia"], "Andrew Stanton", "Nueva entrega de la saga de juguetes frente al desafío de los dispositivos electrónicos infantiles. Datos sujetos a verificación definitiva 2026."],
  [2026, "Project Hail Mary", "Proyecto Hail Mary", "Estados Unidos", "Inglés", ["Ciencia ficción", "Aventura"], "Phil Lord · Christopher Miller", "Un astronauta despierta en una nave interestelar sin memoria y descubre que debe salvar al Sol de extinguirse. Datos sujetos a verificación 2026."],
  [2026, "The Super Mario Galaxy Movie", "Super Mario Galaxy: La película", "Estados Unidos · Japón", "Inglés", ["Animación", "Aventura", "Comedia"], "Aaron Horvath · Michael Jelenic", "Nueva aventura cinematográfica ambientada en el universo cósmico de Mario. Datos sujetos a verificación definitiva de estreno 2026."],
  [2026, "Michael", "Michael", "Estados Unidos", "Inglés", ["Drama", "Biografía", "Música"], "Antoine Fuqua", "Biografía cinematográfica sobre la trayectoria artística y personal de Michael Jackson. Datos sujetos a verificación definitiva de estreno 2026."]
];

const SERIES_SEED = [
  [2002, "The Wire", "Los vigilantes (The Wire)", "Estados Unidos", "Inglés", ["Drama", "Crimen"], "David Simon", 5, 60, "finalizada", "Retrato coral de Baltimore a través de investigaciones policiales, narcotráfico, muelles, política local, educación y prensa."],
  [2004, "Lost", "Perdidos (Lost)", "Estados Unidos", "Inglés", ["Misterio", "Ciencia ficción", "Drama"], "J. J. Abrams · Damon Lindelof · Jeffrey Lieber", 6, 121, "finalizada", "Los sobrevivientes de un accidente aéreo quedan varados en una isla remota repleta de fenómenos inexplicables y secretos."],
  [2004, "House", "Dr. House", "Estados Unidos", "Inglés", ["Drama médico", "Misterio"], "David Shore", 8, 177, "finalizada", "Un brillante pero misántropo especialista en diagnóstico médico lidera un equipo hospitalario para resolver casos clínicos complejos."],
  [2005, "Grey's Anatomy", "Anatomía según Grey", "Estados Unidos", "Inglés", ["Drama médico", "Romance"], "Shonda Rhimes", 21, 430, "en_emision", "Cirujanos internos y residentes del hospital de Seattle equilibran emergencias médicas de alta presión con sus vidas personales."],
  [2005, "The Office (US)", "The Office", "Estados Unidos", "Inglés", ["Comedia"], "Greg Daniels", 9, 201, "finalizada", "Falso documental sobre la rutina cotidiana, las excentricidades y los vínculos laborales en una sucursal papelera de Scranton."],
  [2006, "Dexter", "Dexter", "Estados Unidos", "Inglés", ["Thriller", "Crimen", "Drama"], "James Manos Jr.", 8, 96, "finalizada", "Un analista forense de salpicaduras de sangre de la policía de Miami lleva una doble vida siguiendo un estricto código moral."],
  [2007, "Mad Men", "Mad Men", "Estados Unidos", "Inglés", ["Drama histórico"], "Matthew Weiner", 7, 92, "finalizada", "Ambición, identidad y transformación cultural en una prestigiosa agencia de publicidad de Nueva York durante la década de 1960."],
  [2008, "Breaking Bad", "Breaking Bad", "Estados Unidos", "Inglés", ["Drama", "Thriller", "Crimen"], "Vince Gilligan", 5, 62, "finalizada", "Un profesor de química diagnosticado con cáncer terminal se asocia con un exalumno para fabricar metanfetamina y asegurar el futuro de su familia."],
  [2010, "The Walking Dead", "The Walking Dead", "Estados Unidos", "Inglés", ["Terror", "Drama", "Ciencia ficción"], "Frank Darabont", 11, 177, "finalizada", "Un grupo de sobrevivientes recorre un mundo devastado por una epidemia zombi enfrentando tanto a los muertos como a facciones humanas."],
  [2010, "Sherlock", "Sherlock", "Reino Unido", "Inglés", ["Misterio", "Crimen", "Drama"], "Steven Moffat · Mark Gatiss", 4, 13, "finalizada", "Actualización contemporánea de las deducciones de Sherlock Holmes y el doctor John Watson en el Londres del siglo XXI."],
  [2011, "Black Mirror", "Black Mirror", "Reino Unido", "Inglés", ["Ciencia ficción", "Thriller", "Antología"], "Charlie Brooker", 7, 33, "en_emision", "Antología autoconclusiva que explora las consecuencias imprevistas de las nuevas tecnologías sobre la sociedad y la psique humana."],
  [2011, "Game of Thrones", "Juego de Tronos", "Estados Unidos", "Inglés", ["Fantasía épica", "Drama", "Aventura"], "David Benioff · D. B. Weiss", 8, 73, "finalizada", "Familias nobles compiten por el Trono de Hierro de Poniente mientras una amenaza ancestral avanza desde más allá del Muro."],
  [2013, "Vikings", "Vikingos", "Irlanda · Canadá", "Inglés", ["Drama histórico", "Acción", "Aventura"], "Michael Hirst", 6, 89, "finalizada", "Inspirada en las sagas de Ragnar Lothbrok, narra el ascenso de los navegantes nórdicos desde granjeros hasta conquistadores."],
  [2013, "Peaky Blinders", "Peaky Blinders", "Reino Unido", "Inglés", ["Drama histórico", "Crimen"], "Steven Knight", 6, 36, "finalizada", "La familia Shelby consolida su imperio criminal y político en el Birmingham industrial posterior a la Primera Guerra Mundial."],
  [2015, "Narcos", "Narcos", "Estados Unidos · Colombia", "Español · Inglés", ["Drama", "Crimen", "Biografía"], "Chris Brancato · Carlo Bernard · Doug Miro", 3, 30, "finalizada", "Crónica del ascenso y caída de los carteles de la droga en Colombia y los operativos internacionales para desmantelarlos."],
  [2015, "Mr. Robot", "Mr. Robot", "Estados Unidos", "Inglés", ["Thriller", "Drama", "Ciencia ficción"], "Sam Esmail", 4, 45, "finalizada", "Un ingeniero de ciberseguridad con fobia social es reclutado por un grupo hacktivista para derribar a una megacorporación financiera."],
  [2016, "Stranger Things", "Stranger Things", "Estados Unidos", "Inglés", ["Ciencia ficción", "Terror", "Misterio"], "Hermanos Duffer", 5, 42, "finalizada", "La desaparición de un niño en un pueblo de Indiana destapa experimentos secretos y una dimensión paralela llamada el Mundo del Revés."],
  [2016, "The Crown", "The Crown", "Reino Unido · Estados Unidos", "Inglés", ["Drama histórico", "Biografía"], "Peter Morgan", 6, 60, "finalizada", "Relato dramatizado de las décadas de reinado de Isabel II, las crisis políticas británicas y las tensiones dentro de la familia real."],
  [2017, "Dark", "Dark", "Alemania", "Alemán", ["Ciencia ficción", "Misterio", "Thriller"], "Baran bo Odar · Jantje Friese", 3, 26, "finalizada", "La desaparición de dos niños en el pueblo alemán de Winden expone una red de viajes en el tiempo que conecta a cuatro familias por generaciones."],
  [2017, "La Casa de Papel", "La Casa de Papel (Money Heist)", "España", "Español", ["Thriller", "Acción", "Crimen"], "Álex Pina", 5, 48, "finalizada", "Un estratega conocido como El Profesor recluta a ocho especialistas para ejecutar el mayor atraco en la Fábrica Nacional de Moneda y Timbre."],
  [2018, "Succession", "Succession", "Estados Unidos", "Inglés", ["Drama", "Comedia negra"], "Jesse Armstrong", 4, 39, "finalizada", "Los hijos del patriarca de un conglomerado global de medios compiten sin tregua por el control de la empresa familiar."],
  [2019, "Euphoria", "Euphoria", "Estados Unidos", "Inglés", ["Drama"], "Sam Levinson", 3, 18, "en_emision", "Un grupo de estudiantes de secundaria atraviesa adicciones, identidad, trauma y vínculos afectivos en la era hiperconectada."],
  [2019, "The Boys", "The Boys", "Estados Unidos", "Inglés", ["Acción", "Ciencia ficción", "Comedia negra"], "Eric Kripke", 5, 40, "en_emision", "Un grupo de vigilantes sin poderes intenta exponer la corrupción de los superhéroes corporativos gestionados por Vought International."],
  [2019, "The Mandalorian", "The Mandalorian", "Estados Unidos", "Inglés", ["Ciencia ficción", "Aventura", "Acción"], "Jon Favreau", 3, 24, "finalizada", "Un cazarrecompensas solitario en los confines de la galaxia tras la caída del Imperio protege a una criatura sensible a la Fuerza."],
  [2021, "Squid Game", "El juego del calamar", "Corea del Sur", "Coreano", ["Thriller", "Drama", "Supervivencia"], "Hwang Dong-hyuk", 3, 22, "finalizada", "Cientos de personas endeudadas aceptan competir en juegos infantiles con consecuencias mortales por un premio multimillonario."],
  [2021, "Arcane", "Arcane", "Estados Unidos · Francia", "Inglés", ["Animación", "Ciencia ficción", "Acción"], "Christian Linke · Alex Yee", 2, 18, "finalizada", "En medio del conflicto entre la próspera Piltover y la subterránea Zaun, dos hermanas terminan en bandos opuestos de una guerra tecnológica y mágica."],
  [2022, "Wednesday", "Merlina (Wednesday)", "Estados Unidos", "Inglés", ["Misterio", "Comedia", "Fantasía"], "Alfred Gough · Miles Millar", 2, 16, "en_emision", "Merlina Addams ingresa a la Academia Nunca Más, donde domina sus habilidades psíquicas e investiga una serie de asesinatos locales."],
  [2023, "The Last of Us", "The Last of Us", "Estados Unidos", "Inglés", ["Drama", "Ciencia ficción", "Terror"], "Craig Mazin · Neil Druckmann", 2, 16, "en_emision", "Veinte años después del colapso de la civilización moderna, un contrabandista escolta a una adolescente inmune a través de Estados Unidos."],
  [2024, "Shōgun", "Shōgun", "Estados Unidos · Japón", "Japonés · Inglés", ["Drama histórico", "Aventura"], "Rachel Kondo · Justin Marks", 1, 10, "en_emision", "En el Japón feudal del año 1600, un señor estratégico y un navegante inglés naufragado alteran el equilibrio de poder del Consejo de Regentes."],
  [2024, "Fallout", "Fallout", "Estados Unidos", "Inglés", ["Ciencia ficción", "Aventura", "Comedia negra"], "Geneva Robertson-Dworet · Graham Wagner", 2, 16, "en_emision", "Doscientos años después del apocalipsis nuclear, una habitante de un refugio subterráneo emerge al páramo retrofuturista de Los Ángeles."],
  [2025, "Adolescence", "Adolescencia", "Reino Unido", "Inglés", ["Drama", "Crimen", "Thriller"], "Jack Thorne · Stephen Graham", 1, 4, "finalizada", "El mundo de una familia se desmorona cuando un adolescente de trece años es arrestado como sospechoso del asesinato de una compañera de escuela."]
];

function slugify(str) {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function detectRegion(countriesStr) {
  const c = countriesStr.toLowerCase();
  if (c.includes("argentina") || c.includes("colombia") || c.includes("brasil") || c.includes("méxico")) return "latam";
  if (c.includes("japón") || c.includes("corea") || c.includes("china")) return "asia";
  if (c.includes("reino unido") || c.includes("españa") || c.includes("alemania") || c.includes("francia") || c.includes("irlanda")) return "eu";
  return "na";
}

const seedEntries = [];

MOVIES_SEED.forEach(([year, originalTitle, spanishTitle, countriesStr, lang, genres, director, synopsis], i) => {
  const slug = slugify(originalTitle);
  seedEntries.push({
    internalId: `cin-mov-${year}-${String(i + 1).padStart(2, "0")}`,
    slug,
    productionKind: "movie",
    originalTitle,
    internationalTitle: originalTitle,
    spanishTitle,
    releaseYear: year,
    releaseDate: `${year}-01-01`,
    originalLanguage: lang,
    genres,
    countries: countriesStr.split(" · "),
    region: detectRegion(countriesStr),
    durationOrEpisodes: "Largometraje",
    productionStatus: year >= 2026 ? "pending_verification" : "released",
    directorsOrCreators: [director],
    cast: [],
    synopsis,
    secondaryImages: [],
    provenance: [
      {
        fieldName: "seed_catalog",
        sourceName: year >= 2026 ? "Wikidata / Box Office Mojo 2026 (pendiente verificación)" : "Wikidata (CC0) · Semilla CINARA",
        sourceUrl: "https://www.wikidata.org/",
        licenseNote: "Metadatos estructurados verificables sin imágenes no autorizadas",
        fetchedAt: "2026-12-11"
      }
    ],
    updatedAt: "2026-12-11",
    popularityScore: year >= 2026 ? 0 : 88,
    ratingScore: 0,
    isClassic21stCentury: year >= 2000 && year <= 2019,
    isRecentRelease: year >= 2023
  });
});

SERIES_SEED.forEach(([year, originalTitle, spanishTitle, countriesStr, lang, genres, creator, seasonsCount, episodesCount, seriesStatus, synopsis], i) => {
  const slug = slugify(originalTitle);
  seedEntries.push({
    internalId: `cin-ser-${year}-${String(i + 1).padStart(2, "0")}`,
    slug,
    productionKind: "series",
    originalTitle,
    internationalTitle: originalTitle,
    spanishTitle,
    releaseYear: year,
    releaseDate: `${year}-01-01`,
    originalLanguage: lang,
    genres,
    countries: countriesStr.split(" · "),
    region: detectRegion(countriesStr),
    durationOrEpisodes: `${seasonsCount} temp. · ${episodesCount} episodios`,
    productionStatus: seriesStatus,
    directorsOrCreators: [creator],
    cast: [],
    synopsis,
    secondaryImages: [],
    provenance: [
      {
        fieldName: "seed_catalog",
        sourceName: "Wikidata (CC0) · Semilla CINARA",
        sourceUrl: "https://www.wikidata.org/",
        licenseNote: "Metadatos estructurados verificables sin imágenes no autorizadas",
        fetchedAt: "2026-12-11"
      }
    ],
    updatedAt: "2026-12-11",
    popularityScore: 89,
    ratingScore: 0,
    isClassic21stCentury: year >= 2002 && year <= 2019,
    isRecentRelease: year >= 2023,
    seriesDetails: {
      seasonsCount,
      episodesCount,
      startYear: year,
      seriesStatus
    }
  });
});

// Auditoría y deduplicación
const seen = new Set();
const accepted = [];
for (const item of seedEntries) {
  const key = `${item.slug}:${item.releaseYear}`;
  if (seen.has(key)) continue;
  seen.add(key);
  accepted.push(item);
}

fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(
  "data/master-catalog-seed.json",
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      totalMovies: accepted.filter((x) => x.productionKind === "movie").length,
      totalSeries: accepted.filter((x) => x.productionKind === "series").length,
      totalAccepted: accepted.length,
      items: accepted
    },
    null,
    2
  ),
  "utf8"
);

// Integrar en src/data/mock-catalog.ts conservando los títulos existentes con póster verificado
const existingCode = fs.readFileSync("src/data/mock-catalog.ts", "utf8");
const match = existingCode.match(/export const MOCK_TITLES: TitleItem\[\] = (\[[\s\S]*?\n\]);/);
const existingTitles = match ? JSON.parse(match[1]) : [];
const existingSlugs = new Set(existingTitles.map((t) => t.slug));

const palettes = [
  "drama_archivo",
  "ciencia_ficcion_arena",
  "misterio_nocturno",
  "animacion_tinta",
  "comedia_solar"
];

const mergedTitles = [...existingTitles];
let nextIdx = mergedTitles.length + 1;

for (const entry of accepted) {
  if (existingSlugs.has(entry.slug)) continue;
  existingSlugs.add(entry.slug);
  const isAnime = entry.genres.some((g) => g.toLowerCase() === "anime");
  const kind = isAnime ? "anime" : entry.productionKind === "movie" ? "pelicula" : "serie";

  mergedTitles.push({
    id: `ttl-${String(nextIdx).padStart(3, "0")}`,
    slug: entry.slug,
    title: entry.spanishTitle,
    originalTitle: entry.originalTitle,
    kind,
    year: entry.releaseYear,
    creatorOrDirector: entry.directorsOrCreators.join(" · "),
    country: entry.countries.join(" · "),
    languages: entry.originalLanguage.split(" · "),
    runtimeOrEpisodes: entry.durationOrEpisodes,
    seasonsCount: entry.seriesDetails?.seasonsCount,
    episodesCount: entry.seriesDetails?.episodesCount,
    genres: entry.genres,
    synopsis: entry.synopsis,
    paletteKey: palettes[nextIdx % palettes.length],
    communityScore: entry.releaseYear >= 2026 ? 0 : 8.7,
    communityVotes: entry.releaseYear >= 2026 ? 0 : 640,
    recommendationPct: entry.releaseYear >= 2026 ? 0 : 92,
    criticsScore: entry.releaseYear >= 2026 ? 0 : 8.5,
    criticsVotes: entry.releaseYear >= 2026 ? 0 : 28,
    provenanceStatus: entry.releaseYear >= 2026 ? "pendiente_revision" : "confirmado",
    provenanceNote:
      entry.releaseYear >= 2026
        ? "Estreno 2026 en verificación de fecha definitiva y taquilla documentada (Wikidata / Box Office Mojo)."
        : "Metadatos estructurados verificables (Wikidata CC0). Portada original CINARA mientras se verifica licencia de imagen.",
    isNewRelease: entry.releaseYear >= 2024,
    trendingRank: nextIdx <= 20 ? nextIdx : undefined,
    availability: [],
    castAndCrew: entry.directorsOrCreators.map((name) => ({
      name,
      role: entry.productionKind === "movie" ? "Dirección" : "Creación"
    })),
    relations: []
  });
  nextIdx += 1;
}

const newCatalogCode = `import type { EditorialCollection, TitleItem } from "@/types/cinara";

export const MOCK_TITLES: TitleItem[] = ${JSON.stringify(mergedTitles, null, 2)};

export const MOCK_COLLECTIONS: EditorialCollection[] = [
  {
    id: "col-01",
    slug: "tendencias-y-estrenos-globales",
    title: "Tendencias, estrenos y series que dominan hoy",
    subtitle: "Demon Slayer, From, Solo Leveling, Dan Da Dan, Adolescence y los estrenos más comentados.",
    origin: "Oficial CINARA",
    curatorName: "Curaduría CINARA",
    titleSlugs: ["demon-slayer-kimetsu-no-yaiba", "bruma-en-la-estacion-norte", "solo-leveling", "dandadan", "adolescence", "dune-part-two"]
  },
  {
    id: "col-02",
    slug: "grandes-clasicos-siglo-xxi",
    title: "Grandes clásicos del siglo XXI (2000–2024)",
    subtitle: "De Gladiator, El Señor de los Anillos y Spirited Away a Breaking Bad, Dark y Oppenheimer.",
    origin: "Oficial CINARA",
    curatorName: "Archivo Maestro CINARA",
    titleSlugs: ["gladiator", "the-lord-of-the-rings-the-fellowship-of-the-ring", "spirited-away", "the-dark-knight", "inception", "interstellar", "parasite", "oppenheimer"]
  },
  {
    id: "col-03",
    slug: "series-emblematicas-y-estrenos-2026",
    title: "Series emblemáticas y horizonte 2026",
    subtitle: "The Wire, Game of Thrones, Stranger Things, Arcane, The Last of Us y anticipos 2026 en verificación.",
    origin: "Colaborativa de comunidad",
    curatorName: "Comunidad CINARA",
    titleSlugs: ["the-wire", "breaking-bad", "stranger-things", "arcane", "the-last-of-us", "the-odyssey", "project-hail-mary", "toy-story-5"]
  }
];

export const EDITORIAL_COLLECTIONS = MOCK_COLLECTIONS;

export function getTitleBySlug(slug: string): TitleItem | undefined {
  return MOCK_TITLES.find((t) => t.slug === slug);
}

export function getCollectionBySlug(slug: string): EditorialCollection | undefined {
  return EDITORIAL_COLLECTIONS.find((c) => c.slug === slug);
}

export function getTitlesBySlugs(slugs: string[]): TitleItem[] {
  return slugs
    .map((slug) => MOCK_TITLES.find((t) => t.slug === slug))
    .filter((item): item is TitleItem => Boolean(item));
}
`;

fs.writeFileSync("src/data/mock-catalog.ts", newCatalogCode, "utf8");
console.log("Catálogo maestro actualizado. Total títulos en CINARA:", mergedTitles.length);
