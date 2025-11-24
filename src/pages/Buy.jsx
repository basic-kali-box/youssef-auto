import React, { useState } from 'react';
import CarCard from '../components/CarCard';
import { Filter } from 'lucide-react';

// Mock Data
const cars = [
    {
        id: 1,
        name: "Toyota Corolla",
        price: "120,000",
        year: 2018,
        mileage: "50,000",
        brand: "Toyota",
        image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Renault Clio 4",
        price: "95,000",
        year: 2019,
        mileage: "45,000",
        brand: "Renault",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Dacia Duster",
        price: "110,000",
        year: 2020,
        mileage: "60,000",
        brand: "Dacia",
        image: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Volkswagen Golf 7",
        price: "180,000",
        year: 2017,
        mileage: "80,000",
        brand: "Volkswagen",
        image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Peugeot 208",
        price: "85,000",
        year: 2016,
        mileage: "90,000",
        brand: "Peugeot",
        image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Hyundai Tucson",
        price: "210,000",
        year: 2021,
        mileage: "30,000",
        brand: "Hyundai",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800&auto=format&fit=crop"
    }
];

const Buy = () => {
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [priceRange, setPriceRange] = useState('All');

    const filteredCars = cars.filter(car => {
        const brandMatch = selectedBrand === 'All' || car.brand === selectedBrand;
        // Simple price logic for demo
        const price = parseInt(car.price.replace(/,/g, ''));
        let priceMatch = true;
        if (priceRange === 'Low') priceMatch = price < 100000;
        if (priceRange === 'High') priceMatch = price >= 100000;

        return brandMatch && priceMatch;
    });

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Trouvez la Voiture Parfaite</h1>
                    <p className="text-gray-600">Inspectée, garantie et prête à rouler.</p>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-xl shadow-sm mb-8 flex flex-wrap items-center gap-4">
                    <div className="flex items-center text-gray-500 mr-2">
                        <Filter className="h-5 w-5 mr-2" />
                        <span className="font-medium">Filtres:</span>
                    </div>

                    <select
                        className="form-select bg-gray-50 border border-gray-200 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                        value={selectedBrand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                    >
                        <option value="All">Toutes les Marques</option>
                        <option value="Toyota">Toyota</option>
                        <option value="Renault">Renault</option>
                        <option value="Dacia">Dacia</option>
                        <option value="Volkswagen">Volkswagen</option>
                        <option value="Peugeot">Peugeot</option>
                        <option value="Hyundai">Hyundai</option>
                    </select>

                    <select
                        className="form-select bg-gray-50 border border-gray-200 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                        value={priceRange}
                        onChange={(e) => setPriceRange(e.target.value)}
                    >
                        <option value="All">Tous les Prix</option>
                        <option value="Low">Moins de 100,000 MAD</option>
                        <option value="High">Plus de 100,000 MAD</option>
                    </select>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>

                {filteredCars.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        Aucune voiture ne correspond à vos critères.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Buy;
