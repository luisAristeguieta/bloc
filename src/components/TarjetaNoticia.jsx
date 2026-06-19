
function TarjetaNoticia({ info }) {
    return (
        <div>
            <div>
                <span>#{info.id}</span>
                <span>👤 Usuario {info.userId}</span>
            </div>
            <h3>{info.title}</h3>
            <p>{info.body}</p>
            <button>📖 Leer más</button>
        </div>
    );
}

export default TarjetaNoticia;