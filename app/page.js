'use client';
import { useState } from 'react';
import { caregivers } from '../lib/caregivers';

export default function Home() {
  const [city, setCity] = useState('');

  const filtered = caregivers.filter(c =>
    c.city.toLowerCase().includes(city.toLowerCase())
  );

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-2">CareMatch Seniors</h1>
      <p className="text-center text-gray-600 mb-8">Reliable caregivers in markets where families can't find help.</p>

      <input
        className="w-full border rounded-lg px-4 py-3 mb-8 text-lg"
        placeholder="Enter city (e.g. Orlando, Houston)..."
        value={city}
        onChange={e => setCity(e.target.value)}
      />

      <div className="space-y-6">
        {filtered.map(c => (
          <div key={c.id} className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex justify-between">
              <h2 className="text-2xl font-semibold">{c.name}</h2>
              <span className="text-green-700 font-medium">${c.rate}/hr</span>
            </div>
            <p className="text-gray-600 mt-1">{c.city} • {c.experience} experience</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {c.skills.map(s => <span key={s} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">{s}</span>)}
            </div>
            <a href={`tel:${c.phone}`} className="mt-4 inline-block bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700">Contact {c.phone}</a>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p className="text-center text-gray-500">No caregivers in that area yet. Expand your search.</p>}
    </main>
  );
}
