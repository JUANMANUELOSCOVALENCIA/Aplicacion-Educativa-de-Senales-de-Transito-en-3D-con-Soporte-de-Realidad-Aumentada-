import { Link } from 'react-router-dom';
import { FaBook, FaCamera, FaGraduationCap, FaRocket } from 'react-icons/fa';

function Home() {
    return (
        <div className="h-full flex items-center justify-center px-4 py-6 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 overflow-y-auto">
            <div className="max-w-6xl w-full">
                {/* Hero Section */}
                <div className="text-center mb-6 md:mb-8">
                    <div className="inline-block mb-3 md:mb-4 px-3 md:px-4 py-1.5 md:py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="text-white/90 text-xs md:text-sm font-medium">
              🇧🇴 Aprende Señales de Tránsito
            </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-3 md:mb-4 leading-tight">
                        Señales Bolivia
                        <span className="block text-xl sm:text-2xl md:text-3xl lg:text-5xl text-white/90 font-bold mt-2">
              Realidad Aumentada
            </span>
                    </h1>

                    <p className="text-base md:text-xl text-white/90 max-w-2xl mx-auto px-4">
                        Aprende las señales de tránsito bolivianas con tecnología AR
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 md:gap-4 max-w-5xl mx-auto mb-6 md:mb-8">
                    <FeatureCard
                        icon={FaBook}
                        title="Catálogo 3D"
                        description="Explora modelos 3D"
                        color="from-blue-500 to-blue-600"
                        to="/catalog"
                    />

                    <FeatureCard
                        icon={FaCamera}
                        title="Modo AR"
                        description="Realidad aumentada"
                        color="from-purple-500 to-purple-600"
                        to="/ar"
                    />
                </div>

                {/* CTA */}
                <div className="text-center">
                    <Link
                        to="/catalog"
                        className="inline-flex items-center space-x-2 px-6 md:px-8 py-3 md:py-4 bg-white text-blue-600 rounded-full font-bold text-base md:text-lg shadow-2xl hover:scale-105 hover:shadow-white/20 transition-base"
                    >
                        <span>Comenzar Ahora</span>
                        <FaRocket />
                    </Link>
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ icon: Icon, title, description, color, to, isInfo }) {
    const cardContent = (
        <>
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-2 md:mb-3 group-hover:scale-110 transition-base mx-auto`}>
                <Icon className="text-white text-lg md:text-xl" />
            </div>
            <h3 className="font-bold text-white text-sm md:text-lg mb-1">{title}</h3>
            <p className="text-white/80 text-xs md:text-sm">{description}</p>
        </>
    );

    const baseClass = "group bg-white/10 backdrop-blur-md rounded-2xl p-3 md:p-5 border border-white/20 transition-base hover:bg-white/20 hover:scale-105 text-center";

    if (isInfo) {
        return <div className={baseClass}>{cardContent}</div>;
    }

    return (
        <Link to={to} className={baseClass}>
            {cardContent}
        </Link>
    );
}

export default Home;