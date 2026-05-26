import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Pressable
} from 'react-native';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);
  
  // [DESAFIO 2] Estado para controlar o filtro atual: 'todas', 'concluidas' ou 'pendentes'
  const [filtro, setFiltro] = useState('todas');

  // 1. Função para adicionar tarefa (Impedindo vazias)
  function adicionarTarefa() {
    if (tarefa.trim() === '') {
      return;
    }

    const novaTarefa = {
      id: Date.now(),
      nome: tarefa,
      concluida: false
    };

    setTarefas([...tarefas, novaTarefa]);
    setTarefa('');
  }

  // 2. Função para alternar o status de concluída
  function concluirTarefa(id) {
    const listaAtualizada = tarefas.map(item => {
      if (item.id === id) {
        return {
          ...item,
          concluida: !item.concluida
        };
      }
      return item;
    });

    setTarefas(listaAtualizada);
  }

  // 3. Função para excluir tarefa
  function excluirTarefa(id) {
    const listaAtualizada = tarefas.filter(item => item.id !== id);
    setTarefas(listaAtualizada);
  }

  // 4. Contador dinâmico de tarefas concluídas
  const totalConcluidas = tarefas.filter(item => item.concluida).length;

  // [DESAFIO 2] Lógica para filtrar a lista que será exibida no FlatList
  const tarefasFiltradas = tarefas.filter(item => {
    if (filtro === 'concluidas') {
      return item.concluida;
    }
    if (filtro === 'pendentes') {
      return !item.concluida;
    }
    return true; // 'todas'
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas</Text>

      <Text style={styles.label}>
        Digite uma tarefa e clique em adicionar
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />

      <Pressable style={styles.botao} onPress={adicionarTarefa}>
        <Text style={styles.botaoTexto}>Adicionar</Text>
      </Pressable>

      {/* Painel de contadores de tarefas */}
      <View style={styles.containerContadores}>
        <Text style={styles.labelContador}>
          Tarefas totais: <Text style={styles.negrito}>{tarefas.length}</Text>
        </Text>
        <Text style={styles.labelContador}>
          Concluídas: <Text style={styles.negrito}>{totalConcluidas}</Text>
        </Text>
      </View>

      {/* Barra de botões de Filtros */}
      <View style={styles.containerFiltros}>
        <Pressable 
          style={[styles.botaoFiltro, filtro === 'todas' && styles.botaoFiltroAtivo]}
          onPress={() => setFiltro('todas')}
        >
          <Text style={[styles.textoFiltro, filtro === 'todas' && styles.textoFiltroAtivo]}>Todas</Text>
        </Pressable>

        <Pressable 
          style={[styles.botaoFiltro, filtro === 'concluidas' && styles.botaoFiltroAtivo]}
          onPress={() => setFiltro('concluidas')}
        >
          <Text style={[styles.textoFiltro, filtro === 'concluidas' && styles.textoFiltroAtivo]}>Concluídas</Text>
        </Pressable>

        <Pressable 
          style={[styles.botaoFiltro, filtro === 'pendentes' && styles.botaoFiltroAtivo]}
          onPress={() => setFiltro('pendentes')}
        >
          <Text style={[styles.textoFiltro, filtro === 'pendentes' && styles.textoFiltroAtivo]}>Pendentes</Text>
        </Pressable>
      </View>

      {}
      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              style={{ flex: 1 }}
              onPress={() => concluirTarefa(item.id)}
            >
              <Text
                key={item.concluida ? 'concluida' : 'pendente'}
                style={[
                  styles.nome,
                  item.concluida && styles.concluida
                ]}
              >
                {item.nome}
              </Text>
            </Pressable>

            <Pressable onPress={() => excluirTarefa(item.id)}>
              <Text style={styles.excluir}>X</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666'
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  botao: {
    width: '100%',
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 25,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  containerContadores: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  labelContador: {
    fontSize: 16,
    color: '#444'
  },
  negrito: {
    fontWeight: 'bold',
    color: '#007BFF'
  },
  
  // ESTILOS DO DESAFIO 2 (Filtros)
  containerFiltros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  botaoFiltro: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  botaoFiltroAtivo: {
    backgroundColor: '#007BFF',
    borderColor: '#007BFF',
  },
  textoFiltro: {
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  textoFiltroAtivo: {
    color: '#fff',
    fontWeight: 'bold',
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9'
  },
  nome: {
    fontSize: 18,
    color: '#333'
  },
  concluida: {
    textDecorationLine: 'line-through',
    color: '#999',
    fontStyle: 'italic'
  },
  excluir: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 18,
    paddingHorizontal: 10
  },
});