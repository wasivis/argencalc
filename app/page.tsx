"use client";
import React, { useState, useEffect } from 'react';

interface ExchangeRate {
  casa: string;
  nombre: string;
  venta: number;
  fechaActualizacion: string;
}

export default function DolarTracker() {
  const [usdAmount, setUsdAmount] = useState<number>(1);
  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch the current rates from the API
  useEffect(() => {
    fetch("https://dolarapi.com/v1/dolares")
      .then(res => res.json())
      .then(data => {
        setRates(data);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching rates:", err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-emerald-400">ArgenCalc</h1>
        <p className="text-slate-400">Conversor de dólar en tiempo real para Argentina</p>
      </header>

      {/* Input Section */}
      <div className="w-full max-w-md mb-10">
        <label className="block text-sm font-medium mb-2 text-slate-400">Precio en USD</label>
        <div className="relative">
          <span className="absolute left-4 top-3 text-emerald-500 font-bold">$</span>
          <input 
            type="number" 
            placeholder="1.00"
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-xl"
            onChange={(e) => setUsdAmount(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
        {loading ? (
          <p>Cargando tasas...</p>
        ) : (
          rates.map((rate) => (
            <div key={rate.casa} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 transition-all group">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-300 capitalize">{rate.nombre}</h2>
                <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                  Venta: ${rate.venta}
                </span>
              </div>
              <p className="text-4xl font-bold text-white">
                ${(usdAmount * rate.venta).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-slate-500 mt-2 italic">Actualizado: {new Date(rate.fechaActualizacion).toLocaleTimeString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}