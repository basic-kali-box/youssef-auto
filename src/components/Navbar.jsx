import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Car } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <Car className="h-8 w-8 text-accent group-hover:text-white transition-colors" />
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                                AutoCherif
                            </span>
                            <span className="text-xs text-gray-400">Votre confiance, notre priorité</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="hover:text-accent transition-colors font-medium">Accueil</Link>
                        <Link to="/buy" className="hover:text-accent transition-colors font-medium">Acheter</Link>
                        <Link to="/sell" className="hover:text-accent transition-colors font-medium">Vendre</Link>
                        <a href="#contact" className="bg-accent text-slate-900 px-5 py-2 rounded-full font-bold hover:bg-yellow-400 transition-colors">
                            Contact
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <div className="flex flex-col space-y-4">
                            <Link to="/" className="block hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Accueil</Link>
                            <Link to="/buy" className="block hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Acheter</Link>
                            <Link to="/sell" className="block hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Vendre</Link>
                            <a href="#contact" className="block hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
