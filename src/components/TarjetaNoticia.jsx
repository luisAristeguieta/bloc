
function TarjetaNoticia({ info }) {
    return (
        <div className="card">
            <div className="card-header">
                <span className="card-id">#{info.id}</span>
                <span className="card-user">👤 Usuario {info.userId}</span>
            </div>
            <h3 className="card-titulo">{info.title}</h3>
            <p className="card-body">{info.body}</p>
            <button className="card-boton">📖 Leer más</button>
        </div>
    );
}

export default TarjetaNoticia;