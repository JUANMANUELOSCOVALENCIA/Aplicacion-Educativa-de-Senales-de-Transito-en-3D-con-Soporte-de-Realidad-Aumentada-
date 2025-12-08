import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ARMode from './pages/ARMode';
import Presentation from "./pages/Presentacion.jsx";

function App() {
    return (
        <Router>
            <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50">
                <Navbar />
                <main className="flex-1 overflow-hidden">
                    <Routes>
                        <Route path="/" element={<Presentation />} />
                        <Route path="/catalog" element={<Catalog />} />
                        <Route path="/ar" element={<ARMode />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;