import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Fatima",
        location: "Casablanca",
        text: "AutoCherif m'a aidé à vendre ma voiture rapidement et à un bon prix. Leur inspection était impeccable !",
        rating: 5
    },
    {
        id: 2,
        name: "Ahmed",
        location: "Rabat",
        text: "J'ai acheté une voiture d'occasion en toute confiance. Transparent et professionnel !",
        rating: 5
    },
    {
        id: 3,
        name: "Leila",
        location: "Marrakech",
        text: "Service rapide et honnête. Je recommande AutoCherif à tous mes amis.",
        rating: 4
    },
    {
        id: 4,
        name: "Karim",
        location: "Fès",
        text: "Ils m'ont contacté en moins d'une heure après mon formulaire. Parfait !",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Avis de Nos Clients</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Découvrez ce que nos clients disent de leur expérience avec AutoCherif.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {testimonials.map((item) => (
                        <div key={item.id} className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                            <div className="flex mb-4 text-accent">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < item.rating ? 'fill-current' : 'text-gray-300'}`} />
                                ))}
                            </div>
                            <p className="text-gray-700 mb-6 italic">"{item.text}"</p>
                            <div className="flex items-center">
                                <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold">
                                    {item.name[0]}
                                </div>
                                <div className="ml-3">
                                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                                    <span className="text-xs text-gray-500">{item.location}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
