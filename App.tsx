import React, { useState } from 'react';
import { CONTEUDO_MEMORIA } from './constants';
import { ConteudoMemoriaItem, PeriodoHistorico } from './types';
import Timeline from './components/Timeline';
import DetailModal from './components/DetailModal';
import InfoStats from './components/InfoStats';
import { Map, Info, BookOpen, ExternalLink, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodoHistorico>(PeriodoHistorico.DITADURA);
  const [selectedItem, setSelectedItem] = useState<ConteudoMemoriaItem | null>(null);
  const [showPadlet, setShowPadlet] = useState(false);

  const filteredItems = Object.values(CONTEUDO_MEMORIA).filter(
    (item) => item.periodo === selectedPeriod
  );

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50">
      {/* Header */}
      <header className="bg-amazon-900 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-amazon-50">
              Guia de Memória de Roraima
            </h1>
            <p className="text-amazon-200 text-sm mt-1 max-w-lg">
              Ressignificando o espaço público e a história dos Antigos Territórios e da Ditadura Militar.
            </p>
          </div>
          <button 
            onClick={() => setShowPadlet(!showPadlet)}
            className="hidden sm:flex items-center gap-2 bg-amazon-700 hover:bg-amazon-600 px-4 py-2 rounded-lg transition-colors font-semibold text-sm border border-amazon-600"
          >
            {showPadlet ? <Map size={18}/> : <ExternalLink size={18}/>}
            {showPadlet ? "Voltar ao Guia" : "Mural Interativo (Padlet)"}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        
        {showPadlet ? (
          // Padlet Iframe Section
          <div className="flex-1 w-full h-[80vh] bg-stone-200 flex flex-col items-center justify-center p-4">
             <div className="w-full max-w-6xl h-full bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
                <div className="p-4 bg-stone-100 border-b flex justify-between items-center">
                    <h2 className="font-bold text-stone-700">Mural Colaborativo</h2>
                    <p className="text-xs text-stone-500">Compartilhe suas descobertas</p>
                </div>
                {/* Simulated Padlet/Iframe */}
                <iframe 
                    src="https://padlet.com/embed/placeholder" 
                    className="w-full h-full bg-stone-50"
                    title="Mural Padlet"
                ></iframe>
                <div className="p-4 text-center text-sm text-stone-500">
                    *Para fins de demonstração, o link do Padlet é ilustrativo.
                </div>
             </div>
          </div>
        ) : (
          <>
            {/* Timeline Filter */}
            <Timeline 
              selectedPeriod={selectedPeriod} 
              onSelectPeriod={setSelectedPeriod} 
            />

            <div className="max-w-6xl mx-auto px-4 py-8 w-full">
              
              {/* Stats Overview */}
              <InfoStats />

              {/* Grid of Items */}
              <div className="mb-6">
                 <h2 className="text-2xl font-serif font-bold text-stone-800 border-b-2 border-stone-200 pb-2 mb-6">
                    Locais e Monumentos: {selectedPeriod.split('(')[0]}
                 </h2>
              </div>

              {filteredItems.length === 0 ? (
                <div className="text-center py-20 text-stone-500">
                  <Info size={48} className="mx-auto mb-4 opacity-50"/>
                  <p>Nenhum item cadastrado para este período ainda.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredItems.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="group bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-stone-100 overflow-hidden flex flex-col"
                    >
                      <div className="h-48 overflow-hidden relative">
                        <img 
                          src={item.imagemUrl} 
                          alt={item.nome}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-2 left-2 bg-white/90 px-2 py-1 rounded text-xs font-bold uppercase tracking-wide text-stone-800 shadow-sm">
                          {item.categoria}
                        </div>
                        {item.periodo === PeriodoHistorico.DITADURA && (
                            <div className="absolute top-2 right-2 bg-ditadura-600 px-2 py-1 rounded text-xs font-bold text-white shadow-sm flex items-center gap-1">
                                <BookOpen size={10} /> Análise Crítica
                            </div>
                        )}
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-stone-900 group-hover:text-amazon-800 transition-colors mb-2">
                          {item.nome}
                        </h3>
                        <p className="text-stone-600 text-sm line-clamp-3 mb-4 flex-1">
                          {item.versaoOficial}
                        </p>
                        <div className="mt-auto pt-4 border-t border-stone-100 flex justify-between items-center text-xs text-stone-500">
                            <span>Ver detalhes e crítica</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-serif text-lg text-stone-300 mb-2">Guia Interativo de História e Memória de Roraima</p>
          <p className="text-sm">Desenvolvido para fins educativos. Resgate da memória local e cidadania.</p>
          <div className="mt-6 flex justify-center gap-4 text-xs uppercase tracking-widest opacity-60">
            <span>Ética</span> • <span>História</span> • <span>Verdade</span>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {selectedItem && (
        <DetailModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </div>
  );
};

export default App;