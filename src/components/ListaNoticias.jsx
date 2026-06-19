
import TarjetaNoticia from './TarjetaNoticia';

function ListaNoticias() {
    // Datos de prueba 
    const noticiasPrueba = [
        {
            id: 1,
            userId: 1,
            title: "Noticia de prueba 1",
            body: "Este es el contenido de la noticia de prueba número 1."
        },
        {
            id: 2,
            userId: 2,
            title: "Noticia de prueba 2",
            body: "Este es el contenido de la noticia de prueba número 2."
        },
        {
            id: 3,
            userId: 3,
            title: "Noticia de prueba 3",
            body: "Este es el contenido de la noticia de prueba número 3."
        }
    ];

    return (
        <div>
            {noticiasPrueba.map(noticia => (
                <TarjetaNoticia key={noticia.id} info={noticia} />
            ))}
        </div>
    );
}

export default ListaNoticias;