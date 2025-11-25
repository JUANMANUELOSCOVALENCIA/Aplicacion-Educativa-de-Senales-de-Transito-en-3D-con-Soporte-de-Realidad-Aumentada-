function SignalCard({ signal, onClick, isActive }) {
    return (
        <div
            className={`signal-card ${isActive ? 'active' : ''}`}
            onClick={onClick}
        >
            <div className="signal-card-header" style={{ background: signal.color }}>
                <h3>{signal.nombre}</h3>
            </div>
            <div className="signal-card-body">
                <span className="subcategoria">{signal.subcategoria}</span>
            </div>
        </div>
    );
}

export default SignalCard;