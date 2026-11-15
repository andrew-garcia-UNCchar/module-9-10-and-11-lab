import { Link } from 'react-router';

export default function Navbar() {
    return (
        <nav>
           <Link to="/posts">Home</Link>
            <Link to="/contact">Contact</Link>
        </nav>
    );
}