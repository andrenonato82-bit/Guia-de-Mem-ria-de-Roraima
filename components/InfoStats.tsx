import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { CONTEUDO_MEMORIA } from '../constants';
import { Categoria, PeriodoHistorico } from '../types';

const InfoStats: React.FC = () => {
  // Aggregate data
  const data = Object.values(CONTEUDO_MEMORIA);
  const catCount = data.reduce((acc, item) => {
    acc[item.categoria] = (acc[item.categoria] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.keys(catCount).map(key => ({
    name: key,
    count: catCount[key]
  }));

  const dictatorshipCount = data.filter(i => i.periodo === PeriodoHistorico.DITADURA).length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 mb-8">
      <h3 className="text-xl font-serif font-bold text-stone-800 mb-4">Panorama do Acervo</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-stone-600 mb-4">
            Nosso guia mapeou <strong className="text-amazon-800">{data.length}</strong> locais de memória em Roraima.
            Destes, <strong className="text-ditadura-600">{dictatorshipCount}</strong> estão diretamente ligados ao período da Ditadura Militar ou homenageiam figuras do regime.
          </p>
          <div className="p-4 bg-stone-50 rounded-lg text-sm text-stone-500 italic border-l-4 border-amazon-600">
            "A memória não é apenas o passado, é o passado que perdura no presente."
          </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{fontSize: 10}} interval={0} />
              <YAxis allowDecimals={false} />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.name === Categoria.ESCOLA ? '#16a34a' : '#a16207'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default InfoStats;