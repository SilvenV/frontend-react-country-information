import './App.css';
import Opdracht1 from "./pages/opdracht1/Opdracht1.jsx";
import Opdracht2 from "./pages/opdracht2/Opdracht2.jsx";
import {Routes, Route} from 'react-router-dom';
import NavBar from "./components/navbar/NavBar.jsx";

function App() {
    return (
        <div className="nav-padding">
            <NavBar/>
            <Routes>
                <Route path="/opdracht1" element={<Opdracht1/>}/>
                <Route path="/opdracht2" element={<Opdracht2/>}/>
            </Routes>
        </div>
    )
}

export default App
