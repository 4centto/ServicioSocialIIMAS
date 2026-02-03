import Libro from "./libro.interface";

const Libros: Libro[] = [
    {
        nombre: "El resplandor",
        autor: "Stephen King",
        annio: 1977,
        categoria: [
            "Terror"
        ],
        portada: "/images/portadas/the-shining.jpg",
        resennia: "Una familia queda aislada en un hotel en invierno y lo que parecía un nuevo comienzo se transforma en pesadilla."
    },
    {
        nombre: "El fin de la infancia",
        autor: "Arthur C. Clarke",
        annio: 1953,
        categoria: [
            "Ciencia Ficcion"
        ],
        portada: "/images/portadas/fin-de-la-infancia.jpg",
        resennia: "La llegada de unos extraños alienígenas trae paz a la Tierra… a un precio inimaginable."
    },
    {
        nombre: "Orgullo y prejuicio",
        autor: "Jane Austen",
        annio: 1813,
        categoria: [
            "Romance",
            "Drama"
        ],
        portada: "/images/portadas/orgullo-y-prejuicio.jpg",
        resennia: "Una crítica social y romántica ambientada en la Inglaterra rural del siglo XIX, llena de ingenio y emociones."
    },
    {
        nombre: "La sombra del viento",
        autor: "Carlos Ruiz Zafón",
        annio: 2001,
        categoria: [
            "Drama",
            "Misterio"
        ],
        portada: "/images/portadas/sombra-del-viento.jpeg",
        resennia: "Un joven descubre un libro olvidado y al investigar su autor se adentra en una Barcelona de posguerra llena de secretos."
    },
    {
        nombre: "Mentiras que nos contaron",
        autor: "James W. Loewen",
        annio: 1995,
        categoria: [
            "Historia",
            "Investigación"
        ],
        portada: "/images/portadas/mentiras.jpg",
        resennia: "Un análisis crítico de los libros de texto de historia en EE.UU., que revela mitos y omisiones en la enseñanza."
    },
    {
        nombre: "Fahrenheit 451",
        autor: "Ray Bradbury",
        annio: 1953,
        categoria: [
            "Ciencia Ficcion",
            "Drama"
        ],
        portada: "/images/portadas/farenheit.jpg",
        resennia: "En un futuro en que los libros están prohibidos, un bombero encargado de quemarlos comienza a cuestionar la sociedad que preserva la ignorancia."
    }
]

export default Libros