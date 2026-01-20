import React, { useState } from 'react';
import { ConteudoMemoriaItem, PeriodoHistorico } from '../types';
import { X, BookOpen, AlertTriangle, MessageCircle, MapPin } from 'lucide-react';

interface DetailModalProps {
  item: ConteudoMemoriaItem | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  const [activeTab, setActiveTab] = useState<'oficial' | 'critica'>('oficial');

  if (!item) return null;

  const isDitadura = item.periodo === PeriodoHistorico.DITADURA;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Image Background */}
        <div className="relative h-48 sm:h-64 shrink-0">
          <img 
            src={item.imagemUrl} 
            alt={item.nome} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
            <span className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1 px-2 py-1 bg-black/50 rounded w-fit">
              {item.categoria}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
              {item.nome}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto bg-stone-50">
          
          {/* Tabs */}
          <div className="flex border-b border-stone-200 bg-white sticky top-0 z-10">
            <button
              onClick={() => setActiveTab('oficial')}
              className={`flex-1 py-4 text-sm font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'oficial' 
                  ? 'border-b-4 border-amazon-600 text-amazon-800 bg-stone-50' 
                  : 'text-stone-500 hover:text-amazon-600 hover:bg-stone-50'
              }`}
            >
              <BookOpen size={18} />
              Versão Oficial
            </button>
            <button
              onClick={() => setActiveTab('critica')}
              className={`flex-1 py-4 text-sm font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors ${
                activeTab === 'critica' 
                  ? 'border-b-4 border-ditadura-500 text-ditadura-700 bg-red-50' 
                  : 'text-stone-500 hover:text-ditadura-500 hover:bg-red-50'
              }`}
            >
              <AlertTriangle size={18} />
              Análise Crítica
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {activeTab === 'oficial' ? (
              <div className="animate-fade-in">
                <h3 className="text-lg font-serif font-bold text-stone-800 mb-3 border-l-4 border-amazon-500 pl-3">
                  A Narrativa Tradicional
                </h3>
                <p className="text-stone-700 leading-relaxed text-lg">
                  {item.versaoOficial}
                </p>
                <div className="mt-6 p-4 bg-stone-100 rounded-lg text-sm text-stone-600">
                  <p className="flex items-center gap-2 font-semibold mb-1">
                    <MapPin size={16} /> Contexto Histórico:
                  </p>
                   Esta versão é a que geralmente encontramos em placas comemorativas, livros didáticos antigos e discursos oficiais do governo.
                </div>
              </div>
            ) : (
              <div className="animate-fade-in">
                <h3 className="text-lg font-serif font-bold text-ditadura-800 mb-3 border-l-4 border-ditadura-500 pl-3">
                  O Que Não Te Contaram
                </h3>
                <p className="text-stone-800 leading-relaxed text-lg font-medium">
                  {item.analiseCritica}
                </p>
                {isDitadura && (
                  <div className="mt-4 flex items-start gap-3 text-ditadura-700 bg-ditadura-50 p-4 rounded-lg border border-ditadura-200">
                    <AlertTriangle className="shrink-0 mt-1" size={20} />
                    <p className="text-sm">
                      <strong>Atenção:</strong> Este monumento/local celebra figuras ou datas ligadas a um regime de exceção. Refletir sobre isso é um ato de cidadania.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Pedagogical Reflection */}
            <div className="mt-8 border-t-2 border-stone-200 pt-6">
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-3 text-indigo-800">
                  <MessageCircle size={24} />
                  <h4 className="font-bold text-lg">Atividade de Reflexão</h4>
                </div>
                <p className="text-indigo-900 italic text-lg font-serif">
                  "{item.atividadeReflexao}"
                </p>
                <div className="mt-4 text-sm text-indigo-600">
                  Sugestão: Discuta esta questão com seus colegas ou pesquise depoimentos de moradores antigos sobre este local.
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-4">
              {item.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-stone-200 text-stone-600 text-xs font-bold uppercase rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;