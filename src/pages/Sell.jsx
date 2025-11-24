import React from 'react';
import { Upload, Send } from 'lucide-react';

const Sell = () => {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Vendez Votre Voiture</h1>
                        <p className="text-gray-600">
                            Remplissez le formulaire ci-dessous et nous vous contacterons en moins d'une heure.
                        </p>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Marque / Modèle</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                                    placeholder="ex: Renault Clio 4"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Année</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                                    placeholder="ex: 2019"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Kilométrage</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                                    placeholder="ex: 50000"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                                    placeholder="06 XX XX XX XX"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Photos</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-accent transition-colors cursor-pointer bg-gray-50">
                                <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                                <p className="text-sm text-gray-500">Cliquez pour ajouter des photos ou glissez-déposez ici</p>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-accent text-slate-900 font-bold py-4 rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center"
                        >
                            <Send className="h-5 w-5 mr-2" />
                            Soumettre ma demande
                        </button>
                    </form>

                    <p className="text-center text-xs text-gray-400 mt-6">
                        Vos informations sont sécurisées et ne seront utilisées que pour l'évaluation de votre véhicule.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Sell;
