'use client'
import { useState } from 'react';

interface Country {
    name: string;
    flag: string;
    code: string;
}
const countries: Country[] = [
    { name: 'United States', flag: '🇺🇸', code: 'US' },
    { name: 'United Kingdom', flag: '🇬🇧', code: 'GB' },
    { name: 'Canada', flag: '🇨🇦', code: 'CA' },
    { name: 'Australia', flag: '🇦🇺', code: 'AU' },
    { name: 'Germany', flag: '🇩🇪', code: 'DE' },
    { name: 'France', flag: '🇫🇷', code: 'FR' },
    { name: 'Japan', flag: '🇯🇵', code: 'JP' },
    { name: 'China', flag: '🇨🇳', code: 'CN' },
    { name: 'India', flag: '🇮🇳', code: 'IN' },
    { name: 'Brazil', flag: '🇧🇷', code: 'BR' },
    { name: 'Mexico', flag: '🇲🇽', code: 'MX' },
    { name: 'Spain', flag: '🇪🇸', code: 'ES' },
    { name: 'Italy', flag: '🇮🇹', code: 'IT' },
    { name: 'Netherlands', flag: '🇳🇱', code: 'NL' },
    { name: 'Sweden', flag: '🇸🇪', code: 'SE' },
    { name: 'Pakistan', flag: '🇵🇰', code: 'PK' },
];
export const Combobox =  ()  => {

    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [countries, setCountries] = useState<Country[]>([]);

    const filteredCountries = countries.filter(country =>
        country.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSelect = (country: Country) => {
        setSelectedCountry(country);
        setSearchQuery('');
        setIsOpen(false);
    };

    return (
        <div className="w-full max-w-md">
            {/* Combobox Container */}
            <div className="relative">
                {/* Input with Dropdown Button */}
                <div className="relative">
                    <input

                        type="text"
                        placeholder="Search countries..."
                        value={searchQuery || selectedCountry?.name || ''}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setIsOpen(true);
                        }}
                        onFocus={() => setIsOpen(true)}
                        className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 transition duration-150 ease-in-out"
                    />
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-300 transition-transform"
                        style={{ transform: `translateY(-50%) rotate(${isOpen ? '180deg' : '0deg'})` }}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

                {/* Dropdown Menu */}
                {isOpen && (
                    <div className="absolute w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl max-h-64 overflow-y-auto z-10">
                        {/* Options */}
                        {filteredCountries.length > 0 ? (
                            <div className="p-1">
                                {filteredCountries.map((country) => (
                                    <button
                                        key={country.code}
                                        onClick={() => handleSelect(country)}
                                        className={`w-full px-3 py-2 text-left hover:bg-zinc-800 rounded-md transition-colors flex items-center justify-between ${selectedCountry?.code === country.code ? 'text-zinc-100 bg-zinc-800' : 'text-zinc-300'
                                            }`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="text-xl">{country.flag}</span>
                                            <span>{country.name}</span>
                                        </span>
                                        {selectedCountry?.code === country.code && (
                                            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="p-4 text-center text-zinc-500 text-sm">
                                No countries found
                            </div>
                        )}
                    </div>
                )}
            </div>
            {isOpen && (
                <div
                    className="fixed inset-0 z-0"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}