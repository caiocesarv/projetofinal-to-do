import React, { useState, useEffect } from 'react';

// Header Component
const Header = ({ total, concluidas }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg shadow-lg mb-6">
      <h1 className="text-3xl font-bold mb-2">Lista de Tarefas</h1>
      <div className="flex gap-4 text-sm">
        <span className="bg-white/20 px-3 py-1 rounded-full">
          Total: {total}
        </span>
        <span className="bg-white/20 px-3 py-1 rounded-full">
          Concluídas: {concluidas}
        </span>
        <span className="bg-white/20 px-3 py-1 rounded-full">
          Pendentes: {total - concluidas}
        </span>
      </div>
    </header>
  );
};

// InputTarefa Component
const InputTarefa = ({ onAdicionar }) => {
  const [texto, setTexto] = useState('');

  const handleAdicionar = () => {
    if (texto.trim()) {
      onAdicionar(texto.trim());
      setTexto('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdicionar();
    }
  };

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Digite uma nova tarefa..."
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={handleAdicionar}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition-all"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
};

// Tarefa Component
const Tarefa = ({ tarefa, onToggle, onRemover }) => {
  return (
    <div className={`group flex items-center gap-3 p-4 bg-white border-2 rounded-lg transition-all hover:shadow-md ${
      tarefa.concluida ? 'border-green-300 bg-green-50' : 'border-gray-200'
    }`}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => onToggle(tarefa.id)}
        className="w-5 h-5 cursor-pointer accent-green-600"
      />
      <span className={`flex-1 ${tarefa.concluida ? 'line-through text-gray-500' : 'text-gray-800'}`}>
        {tarefa.texto}
      </span>
      <button
        onClick={() => onRemover(tarefa.id)}
        className="opacity-0 group-hover:opacity-100 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-all text-sm font-medium"
      >
        Remover
      </button>
    </div>
  );
};

// ListaTarefas Component
const ListaTarefas = ({ tarefas, onToggle, onRemover, filtro }) => {
  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === 'pendentes') return !t.concluida;
    if (filtro === 'concluidas') return t.concluida;
    return true;
  });

  if (tarefas.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-xl"> Nenhuma tarefa adicionada ainda</p>
        <p className="text-sm mt-2">Comece adicionando sua primeira tarefa acima!</p>
      </div>
    );
  }

  if (tarefasFiltradas.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-xl">🔍 Nenhuma tarefa encontrada neste filtro</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tarefasFiltradas.map(tarefa => (
        <Tarefa
          key={tarefa.id}
          tarefa={tarefa}
          onToggle={onToggle}
          onRemover={onRemover}
        />
      ))}
    </div>
  );
};

// App Component (Principal)
export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState('todas');

  // useEffect para carregar tarefas do localStorage ao iniciar
  useEffect(() => {
    const tarefasSalvas = localStorage.getItem('tarefas');
    const filtroSalvo = localStorage.getItem('filtro');
    
    if (tarefasSalvas) {
      setTarefas(JSON.parse(tarefasSalvas));
    }
    
    if (filtroSalvo) {
      setFiltro(filtroSalvo);
    }
  }, []);

  // useEffect para salvar tarefas no localStorage sempre que mudarem
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  // useEffect para salvar filtro no localStorage
  useEffect(() => {
    localStorage.setItem('filtro', filtro);
  }, [filtro]);

  const adicionarTarefa = (texto) => {
    const novaTarefa = {
      id: Date.now(),
      texto,
      concluida: false
    };
    setTarefas([...tarefas, novaTarefa]);
  };

  const toggleTarefa = (id) => {
    setTarefas(tarefas.map(t =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    ));
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  const limparConcluidas = () => {
    setTarefas(tarefas.filter(t => !t.concluida));
  };

  const totalConcluidas = tarefas.filter(t => t.concluida).length;
  const temConcluidas = totalConcluidas > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-3xl mx-auto">
        <Header total={tarefas.length} concluidas={totalConcluidas} />
        
        <div className="bg-white rounded-lg shadow-xl p-6">
          <InputTarefa onAdicionar={adicionarTarefa} />
          
          {/* Filtros */}
          <div className="flex gap-2 mb-6 flex-wrap">
            <button
              onClick={() => setFiltro('todas')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filtro === 'todas'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFiltro('pendentes')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filtro === 'pendentes'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFiltro('concluidas')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filtro === 'concluidas'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Concluídas
            </button>
            
            {temConcluidas && (
              <button
                onClick={limparConcluidas}
                className="ml-auto px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition-all"
              >
                Limpar Concluídas
              </button>
            )}
          </div>
          
          <ListaTarefas
            tarefas={tarefas}
            onToggle={toggleTarefa}
            onRemover={removerTarefa}
            filtro={filtro}
          />
        </div>
      </div>
    </div>
  );
}