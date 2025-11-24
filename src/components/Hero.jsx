import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900/90 z-0" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Achetez et vendez votre voiture <br />
                        <span className="text-accent">en toute confiance</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Avec AutoCherif, bénéficiez d'une expertise inégalée en inspection de véhicules,
                        négociations transparentes et transactions sécurisées au Maroc.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/buy"
                            className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105 flex items-center"
                        >
                            Voir les voitures
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <Link
                            to="/sell"
                            className="px-8 py-4 bg-accent text-slate-900 rounded-full font-bold hover:bg-yellow-400 transition-all transform hover:scale-105"
                        >
                            Vendre ma voiture
                        </Link>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-400 text-sm">
                        <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                            <span>Inspection Certifiée</span>
                        </div>
                        <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                            <span>Paiement Sécurisé</span>
                        </div>
                        <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                            <span>Support 24/7</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
