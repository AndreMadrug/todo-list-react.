import { useState } from 'react';
import './App.css';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim() !== "") {
      setTarefas([...tarefas, input]);
      setInput("");
    }
  }

  function removerTarefa(indexParaRemover) {
    const novasTarefas = tarefas.filter((_, index) => index !== indexParaRemover);
    setTarefas(novasTarefas);
  }

  return (
    <div className="container">
      <h1>Minha Lista de Tarefas</h1>
      
      <div className="input-group">
        <input 
          type="text"
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Digite uma tarefa..." 
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
            {tarefa}
            <button className="delete-btn" onClick={() => removerTarefa(index)}>
              Remover
            </button>
          </li>
        ))}
      </ul>
      
      {tarefas.length === 0 && <p>Nenhuma tarefa por enquanto.</p>}
    </div>
  );
}

export default App;