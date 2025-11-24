import React from 'react';
import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import { ShieldCheck, Search, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div>
            <Hero />

            {/* About Section */}
            <section id="about" className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pourquoi Choisir AutoCherif ?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Nous simplifions l'achat et la vente de voitures d'occasion avec un processus transparent et sécurisé.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Search className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Diagnostic Automatique</h3>
                            <p className="text-gray-600">
                                Nous utilisons des outils avancés pour inspecter chaque véhicule, garantissant une évaluation précise de l'état mécanique.
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <ShieldCheck className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Vérification Complète</h3>
                            <p className="text-gray-600">
                                Chaque voiture est soigneusement vérifiée pour détecter les problèmes cachés, assurant votre tranquillité d'esprit.
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Zap className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Transaction Rapide</h3>
                            <p className="text-gray-600">
                                Nous négocions les meilleurs prix et finalisons les ventes en toute sécurité, souvent en moins de 24 heures.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials />
        </div>
    );
};

export default Home;
