"use client";
import * as React from 'react';
const movies =[
  {
    "id": "9e118af0-ac92-11e4-81ae-8d1bc921f26d",
    "nombre": "Maquina de Guerra",
    "imagen": [
      "https://cdn.ome.lt/ktK6jH46JtH374qztre0aP1tjyk=/570x0/smart/filters:format(webp)/uploads/conteudo/fotos/Maquina-de-Guerra-1-1200x625.webp",
      "https://elcomercio.pe/resizer/v2/5FEVRJ3W7JG33KC6HJRDXSSSAU.jpg?auth=4e967026c0769c221ecf8e0c563ade6978bc6ea0c12fadc53ff14a3f83d3c75e&width=1200&height=810&quality=75&smart=true"
    ],
    "descripcion": "Bala, guerra y un man inmortal",
    "escala": 2,
    "clasificacion": "pelicula",
    "duracion": "2h 3m",
    "url": "https://www.youtube.com/watch?v=swBvizspN1E"
  },
  {
    "id": "c1a23f70-1c2b-4d9a-9c3b-98c3c5f1b111",
    "nombre": "Ciudad en Llamas",
    "imagen": [
      "https://picsum.photos/1200/700?random=21",
      "https://picsum.photos/1200/700?random=22"
    ],
    "descripcion": "Un policía enfrenta una conspiración que consume toda la ciudad.",
    "escala": 4,
    "clasificacion": "pelicula",
    "duracion": "1h 58m",
    "url": "https://www.youtube.com/watch?v=1roy4o4tqQM"
  },
  {
    "id": "6f7c9c20-3f77-4d63-9c0a-12c456ab2222",
    "nombre": "Horizonte Perdido",
    "imagen": [
      "https://picsum.photos/1200/700?random=31",
      "https://picsum.photos/1200/700?random=32"
    ],
    "descripcion": "Una expedición espacial descubre un planeta lleno de misterios.",
    "escala": 5,
    "clasificacion": "pelicula",
    "duracion": "2h 12m",
    "url": "https://www.youtube.com/watch?v=EXeTwQWrcwY"
  },
  {
    "id": "d4b7c620-90d4-4a47-b9d7-7f3d2a8c3333",
    "nombre": "Sombras del Pasado",
    "imagen": [
      "https://picsum.photos/1200/700?random=41",
      "https://picsum.photos/1200/700?random=42"
    ],
    "descripcion": "Un detective reabre un caso que nunca debió investigarse.",
    "escala": 3,
    "clasificacion": "pelicula",
    "duracion": "2h 5m",
    "url": "https://www.youtube.com/watch?v=YoHD9XEInc0"
  },
  {
    "id": "af45e8d1-5c3e-4b92-8c61-55e4d9f24444",
    "nombre": "La Última Fortaleza",
    "imagen": [
      "https://picsum.photos/1200/700?random=51",
      "https://picsum.photos/1200/700?random=52"
    ],
    "descripcion": "Un grupo de soldados protege la última ciudad libre.",
    "escala": 4,
    "clasificacion": "pelicula",
    "duracion": "2h 20m",
    "url": "https://www.youtube.com/watch?v=TcMBFSGVi1c"
  },
  {
    "id": "5a7e9b11-2a01-4e3d-8b9a-8c1111111111",
    "nombre": "The Big Bang Theory",
    "imagen": [
      "https://picsum.photos/1200/700?random=61",
      "https://picsum.photos/1200/700?random=62"
    ],
    "descripcion": "Un grupo de científicos brillantes intenta entender la vida, el amor y la amistad.",
    "escala": 5,
    "clasificacion": "serie",
    "duracion": "12 temporadas",
    "url": "https://www.youtube.com/watch?v=WBb3fojgW0Q"
  },
  {
    "id": "6b8f0c22-3b12-4f4a-9d7b-9d2222222222",
    "nombre": "Stranger Things",
    "imagen": [
      "https://picsum.photos/1200/700?random=71",
      "https://picsum.photos/1200/700?random=72"
    ],
    "descripcion": "Un grupo de niños descubre fenómenos sobrenaturales en su pequeño pueblo.",
    "escala": 5,
    "clasificacion": "serie",
    "duracion": "4 temporadas",
    "url": "https://www.youtube.com/watch?v=b9EkMc79ZSU"
  },
  {
    "id": "7c9a1d33-4c23-4e5b-a8c8-aa3333333333",
    "nombre": "Breaking Bad",
    "imagen": [
      "https://picsum.photos/1200/700?random=81",
      "https://picsum.photos/1200/700?random=82"
    ],
    "descripcion": "Un profesor de química se convierte en fabricante de metanfetamina.",
    "escala": 5,
    "clasificacion": "serie",
    "duracion": "5 temporadas",
    "url": "https://www.youtube.com/watch?v=HhesaQXLuRY"
  },
  {
    "id": "8dab2e44-5d34-4f6c-b9d9-bb4444444444",
    "nombre": "Game of Thrones",
    "imagen": [
      "https://picsum.photos/1200/700?random=91",
      "https://picsum.photos/1200/700?random=92"
    ],
    "descripcion": "Varias casas nobles luchan por el control del Trono de Hierro.",
    "escala": 4,
    "clasificacion": "serie",
    "duracion": "8 temporadas",
    "url": "https://www.youtube.com/watch?v=KPLWWIOCOOQ"
  }
];


// 1. Interfaz de Datos
interface Movie {
  id: string;
  nombre: string;
  imagen: string[];
  descripcion: string;
  escala: number;
  clasificacion: string;
  duracion?: string;
  url: string;
}

// 2. Componente de la Tarjeta
const MovieCard = ({ movie, index }: { movie: Movie; index: number }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const videoId = movie.url.includes('v=') ? movie.url.split('v=')[1] : "";
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&rel=0`;

  return (
    <div 
      className="group relative flex-none w-[180px] md:w-[240px] h-[280px] md:h-[360px] flex items-end transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={`netflix-number absolute left-[-20%] bottom-[-10px] z-0 select-none transition-colors duration-500 ${isHovered ? 'text-white/20' : 'text-outline'}`}>
        {index + 1}
      </span>

      <div className={`relative z-10 w-[75%] h-full ml-[25%] overflow-hidden rounded-md shadow-2xl transition-all duration-500 ease-out bg-[#181818]
        ${isHovered ? 'scale-150 z-50 -translate-y-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)]' : 'scale-100'}`}>
        
        <img
          src={movie.imagen[0]}
          alt={movie.nombre}
          className={`w-full h-full object-cover transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />

        {isHovered && (
          <div className="absolute inset-0 flex flex-col">
            <div className="h-[60%] w-full">
              <iframe
                src={embedUrl}
                className="w-full h-full pointer-events-none"
                title={movie.nombre}
                allow="autoplay; encrypted-media"
              />
            </div>
            
            <div className="p-3 bg-[#181818] flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-white text-[12px] font-bold truncate">{movie.nombre}</h3>
                <p className="text-[10px] text-gray-400 line-clamp-2 mt-1 leading-tight">
                  {movie.descripcion}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400 text-[10px] font-bold">
                  {(movie.escala || 0) * 20}% para ti
                </span>
                <span className="border border-gray-500 px-1 text-[8px] text-gray-300 uppercase">
                  {movie.duracion}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 3. COMPONENTE PRINCIPAL CON EXPORT DEFAULT (Esto arregla tu error)
export default function TopTenPage() {
  

  return (
    <main className="min-h-screen bg-[#141414] py-20 overflow-x-hidden">
      <h2 className="text-white text-2xl font-bold mb-12 px-12 md:px-20">Top 10 de contenido hoy</h2>
      
      <div className="flex gap-4 overflow-x-auto no-scrollbar px-12 md:px-20 pb-32">
        {movies.slice(0, 10).map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </main>
  );
}