import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-slate-950 text-gray-300 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Contactez-Nous</h3>
                        <div className="space-y-3">
                            <a
                                href="https://wa.me/212XXXXXXXXX"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-2 hover:text-accent transition-colors"
                            >
                                <MessageCircle className="h-5 w-5 text-green-500" />
                                <span>WhatsApp: Envoyer un message</span>
                            </a>
                            <div className="flex items-center space-x-2">
                                <Phone className="h-5 w-5 text-accent" />
                                <span>+212-XXX-XXXXXX</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <MapPin className="h-5 w-5 text-accent" />
                                <span>Casablanca, Maroc</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Clock className="h-5 w-5 text-accent" />
                                <span>Lundi-Dimanche, 9h-18h</span>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Suivez-Nous</h3>
                        <p className="mb-4">Partagez nos posts sur les réseaux sociaux !</p>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors">
                                <Facebook className="h-6 w-6" />
                            </a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-pink-600 hover:text-white transition-colors">
                                <Instagram className="h-6 w-6" />
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Navigation</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="hover:text-accent transition-colors">Accueil</Link></li>
                            <li><Link to="/buy" className="hover:text-accent transition-colors">Acheter une Voiture</Link></li>
                            <li><Link to="/sell" className="hover:text-accent transition-colors">Vendre Ma Voiture</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} AutoCherif. Tous droits réservés.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
