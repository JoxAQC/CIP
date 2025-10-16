export interface Waypoint {
  id: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
}

export interface Route {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageId: string;
  difficulty: "Fácil" | "Moderada" | "Difícil";
  duration: number; // in hours
  distance: number; // in km
  altitude: number; // in meters
  waypoints: Waypoint[];
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface User {
    name: string;
    avatarUrl: string;
    vicunaPoints: number;
    badges: Badge[];
    routeHistory: { routeId: string; completedAt: string }[];
}

export interface GuideContent {
    title: string;
    content: string;
}

export const routes: Route[] = [
  {
    id: "qhapaq-nan-puno",
    title: "Qhapaq Ñan Puno",
    description: "Recorre un tramo del antiguo camino inca con vistas espectaculares.",
    longDescription: "Esta ruta sigue una sección del histórico Qhapaq Ñan, el gran sistema vial andino. Ofrece una inmersión en la historia inca, pasando por paisajes de puna y ofreciendo vistas panorámicas del Altiplano. Es un desafío moderado ideal para los amantes de la historia y el trekking.",
    imageId: "route-qhapaq-nan",
    difficulty: "Moderada",
    duration: 6,
    distance: 15,
    altitude: 4100,
    waypoints: [
        { id: "qn-1", title: "Inicio del Sendero", description: "Punto de partida cerca de la comunidad de Chucuito.", latitude: -15.89, longitude: -69.89 },
        { id: "qn-2", title: "Mirador del Altiplano", description: "Un punto alto con vistas panorámicas.", latitude: -15.87, longitude: -69.92 },
        { id: "qn-3", title: "Fin del Tramo", description: "Llegada al pueblo de Acora.", latitude: -15.85, longitude: -69.95 },
    ]
  },
  {
    id: "orillas-del-titicaca",
    title: "Orillas del Titicaca",
    description: "Una caminata suave por las riberas del lago navegable más alto del mundo.",
    longDescription: "Disfruta de una caminata tranquila y escénica a lo largo de las orillas del majestuoso Lago Titicaca. Esta ruta fácil es perfecta para familias y para aclimatarse a la altitud, ofreciendo contacto directo con la cultura local y la flora y fauna lacustre.",
    imageId: "route-lago-titicaca",
    difficulty: "Fácil",
    duration: 3,
    distance: 7,
    altitude: 3812,
    waypoints: [
        { id: "ot-1", title: "Península de Capachica", description: "Inicio en la comunidad de Llachón.", latitude: -15.65, longitude: -69.83 },
        { id: "ot-2", title: "Playa de Arena Blanca", description: "Una pausa relajante en una playa única.", latitude: -15.63, longitude: -69.84 },
    ]
  },
  {
    id: "canon-de-tinajani",
    title: "Cañón de Tinajani",
    description: "Explora un bosque de piedras con formaciones geológicas impresionantes.",
    longDescription: "Adéntrate en el místico Cañón de Tinajani, un lugar sagrado conocido por sus gigantescas formaciones rocosas de arenisca que se asemejan a figuras humanas y animales. Es una ruta de aventura que combina geología, misterio y paisajes surrealistas.",
    imageId: "route-canon-tinajani",
    difficulty: "Moderada",
    duration: 5,
    distance: 10,
    altitude: 3950,
    waypoints: [
        { id: "ct-1", title: "Entrada al Cañón", description: "Punto de acceso principal al cañón.", latitude: -14.9, longitude: -70.43 },
        { id: "ct-2", title: "El Altar Ceremonial", description: "Una formación rocosa central usada en rituales.", latitude: -14.92, longitude: -70.45 },
    ]
  },
  {
    id: "ruta-de-las-chullpas",
    title: "Ruta de las Chullpas",
    description: "Visita las enigmáticas torres funerarias de Sillustani.",
    longDescription: "Esta ruta cultural te lleva al complejo arqueológico de Sillustani, famoso por sus 'chullpas' o torres funerarias de piedra que se elevan hasta 12 metros de altura. Rodeado por el Lago Umayo, el paisaje es tan impresionante como la historia pre-inca que alberga.",
    imageId: "route-sillustani",
    difficulty: "Fácil",
    duration: 2.5,
    distance: 5,
    altitude: 3840,
    waypoints: [
        { id: "rc-1", title: "Centro de Visitantes", description: "Inicio del recorrido.", latitude: -15.72, longitude: -70.15 },
        { id: "rc-2", title: "Mirador del Lago Umayo", description: "Vista panorámica del lago y las chullpas.", latitude: -15.72, longitude: -70.16 },
    ]
  },
  {
    id: "el-arte-de-taquile",
    title: "El Arte Textil de Taquile",
    description: "Descubre la isla de los tejedores en el corazón del Titicaca.",
    longDescription: "Viaja a la Isla Taquile, declarada Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO por su arte textil. Esta ruta te permite conocer a los maestros tejedores, aprender sobre sus tradiciones y disfrutar de la vida isleña sin vehículos motorizados.",
    imageId: "route-isla-taquile",
    difficulty: "Moderada",
    duration: 8,
    distance: 9,
    altitude: 4050,
    waypoints: [
        { id: "at-1", title: "Puerto Principal", description: "Llegada a la isla y subida por la escalinata.", latitude: -15.77, longitude: -69.68 },
        { id: "at-2", title: "Plaza Central", description: "Corazón de la comunidad y centro de artesanos.", latitude: -15.77, longitude: -69.69 },
    ]
  },
  {
    id: "santuario-de-vicunas",
    title: "Santuario de Vicuñas",
    description: "Observa a las elegantes vicuñas en su hábitat natural en la puna.",
    longDescription: "Una ruta de ecoturismo puro en las altas llanuras de Puno. Aprende sobre la conservación de la vicuña, el animal nacional de Perú, y su valiosa fibra. Con suerte, podrás observar a estos gráciles camélidos en grandes manadas, una experiencia inolvidable.",
    imageId: "route-reserva-vicunas",
    difficulty: "Difícil",
    duration: 7,
    distance: 12,
    altitude: 4400,
    waypoints: [
        { id: "sv-1", title: "Posta de Guardaparques", description: "Punto de inicio y registro.", latitude: -15.5, longitude: -70.5 },
        { id: "sv-2", title: "Mirador de Vicuñas", description: "Zona de alta probabilidad de avistamiento.", latitude: -15.52, longitude: -70.53 },
    ]
  },
];

export const user: User = {
    name: "Alex Viajero",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    vicunaPoints: 1250,
    badges: [
        { id: "b1", name: "Guardián de la Puna", description: "Completaste 3 rutas de alta montaña.", icon: "Mountain" },
        { id: "b2", name: "Amigo del Titicaca", description: "Visitaste 2 islas del lago.", icon: "Anchor" },
        { id: "b3", name: "Explorador de Culturas", description: "Completaste 5 rutas culturales.", icon: "Scroll" },
        { id: "b4", name: "Eco-Contribuidor", description: "Realizaste 10 reportes ambientales.", icon: "Leaf" },
    ],
    routeHistory: [
        { routeId: "orillas-del-titicaca", completedAt: "2024-05-10" },
        { routeId: "ruta-de-las-chullpas", completedAt: "2024-05-12" },
    ]
};

export const guideContents: { [key: string]: GuideContent[] } = {
    culture: [
        { title: "La Cultura Quechua y Aymara", content: "Puno es un crisol de dos de las culturas más importantes de los Andes. Aprende sobre sus idiomas, cosmovisión y tradiciones que persisten hasta hoy." },
        { title: "Festividades", content: "La Fiesta de la Candelaria en febrero es una de las más grandes de Sudamérica, pero durante todo el año hay celebraciones llenas de color, música y danza." },
    ],
    floraFauna: [
        { title: "La Vicuña", content: "Símbolo nacional, este elegante camélido produce una de las fibras más finas y caras del mundo. Su conservación es un éxito de las comunidades locales." },
        { title: "La Puya de Raimondi", content: "Una planta espectacular que puede tardar hasta 100 años en florecer y luego muere. Verla en flor es un evento único." },
        { title: "El Zampullín del Titicaca", content: "Un ave endémica del lago que ha perdido la capacidad de volar. Es un indicador de la salud del ecosistema acuático." },
    ],
    services: [
        { title: "Hospital Regional Manuel Núñez Butrón", content: "Av. El Sol 1024, Puno. Principal centro médico de la región." },
        { title: "Policía de Turismo", content: "Jr. Deustua 558, Puno. Ofrecen asistencia especializada a visitantes." },
        { title: "Contacto de Emergencia de la Comunidad", content: "Cada ruta en la app tiene un número de contacto local para emergencias o asistencia." },
    ]
};
