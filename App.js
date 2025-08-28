import React, { useState, useEffect } from "react";
import {
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const apagarTodasTarefas = async () => {
    setTarefaSalva([]);
    await AsyncStorage.removeItem("tarefas");
    alert("Todas as tarefas foram apagadas!");
  };
  const [tarefa, setTarefa] = useState("");
  const [tarefaSalva, setTarefaSalva] = useState([]);

  useEffect(() => {
    async function buscarTarefas() {
      const tarefasGuardadas = await AsyncStorage.getItem("tarefas");
      if (tarefasGuardadas) {
        setTarefaSalva(JSON.parse(tarefasGuardadas));
      }
    }
    buscarTarefas();
  }, []);

  const salvarTarefa = async () => {
    if (tarefa === "") {
      alert("Digite uma tarefa primeiro!");
      return;
    }
    const novaTarefa = { id: Date.now().toString(), texto: tarefa };
    const novaLista = [...tarefaSalva, novaTarefa];
    setTarefaSalva(novaLista);
    await AsyncStorage.setItem("tarefas", JSON.stringify(novaLista));
    setTarefa("");
    alert("Tarefa salva com sucesso!");
  };

  const deletarTarefa = async (id) => {
    const tarefaDeletada = tarefaSalva.filter(tarefa => tarefa.id !== id);
    setTarefaSalva(tarefaDeletada);
    await AsyncStorage.setItem("tarefas", JSON.stringify(tarefaDeletada));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.titulo}>Lista de Tarefas 📒</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={salvarTarefa}
      >
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.apagarTodasButton} onPress={apagarTodasTarefas}>
        <Text style={styles.buttonText}>Apagar Todas</Text>
      </TouchableOpacity>
      <FlatList
        data={tarefaSalva}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <SafeAreaView style={styles.tarefasSalvas}>
            <Text style={styles.tarefaText}>{item.texto}</Text>
            <TouchableOpacity onPress={() => deletarTarefa(item.id)} style={styles.deleteButton}>
              <Text style={{ color: 'white' }}>Deletar</Text>
            </TouchableOpacity>
          </SafeAreaView>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  apagarTodasButton: {
    width: 200,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: 300,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  button: {
    display: 'flex',
    width: 200,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'orange',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: 600,
    textAlign: "center",
    color: "white",
  },
  lista: {
    flex: 1,
    flexGrow: 1,
    flexDirection: 'column',
    gap: 10,
    marginTop: 20,
    padding: 20,
  },
  tarefasSalvas: {
    display: 'flex',
    flexDirection: 'row',
    width: 300,
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '2px 2px 8px rgba(0, 0, 0, 0.1)',
  },
  tarefaText: {
    fontSize: 15,
    color: 'black',
    marginLeft: 10,
  },
  deleteButton: {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: 'red',
    padding: 8,
    borderRadius: 5,
    height: 50,
  },
});