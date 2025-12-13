import './NavBar.css';
import {NavLink} from 'react-router-dom';

function NavBar() {
    return (
        <nav>
            <h1>Country Information huiswerk</h1>
            <ul>
                <li><NavLink to="/opdracht1" className={({isActive}) => isActive ? 'active-link' : 'default-link'}>Opdracht 1</NavLink></li>
                <li><NavLink to="/opdracht2" className={({isActive}) => isActive ? 'active-link' : 'default-link'}>Opdracht 2</NavLink></li>
            </ul>
        </nav>
    );
}

export default NavBar;