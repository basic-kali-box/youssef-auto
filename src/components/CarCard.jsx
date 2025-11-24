import React from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Calendar, Tag } from 'lucide-react';

const CarCard = ({ car }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-gray-100 group">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-slate-900 shadow-sm">
                    {car.price} MAD
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{car.name}</h3>

                <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-accent" />
                        <span>{car.year}</span>
                    </div>
                    <div className="flex items-center">
                        <Gauge className="h-4 w-4 mr-2 text-accent" />
                        <span>{car.mileage} km</span>
                    </div>
                    <div className="flex items-center col-span-2">
                        <Tag className="h-4 w-4 mr-2 text-accent" />
                        <span>{car.brand}</span>
                    </div>
                </div>

                <button className="w-full py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors">
                    Voir Détails
                </button>
            </div>
        </div>
    );
};

export default CarCard;
