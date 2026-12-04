import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { guardarReporte } from '@/database/reportesService';

const categorias = ['Residuos', 'Agua', 'Contaminación'];

export default function CrearReporteScreen() {
  const router = useRouter();

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('Residuos');

  const registrar = async () => {
    if (!titulo.trim() || !descripcion.trim()) {
      Alert.alert('Campos obligatorios', 'Completa todos los campos.');
      return;
    }

    try {
      await guardarReporte(titulo.trim(), descripcion.trim(), categoria);

      Alert.alert('Éxito', 'Reporte registrado correctamente.', [
        {
          text: 'Aceptar',
          onPress: () => router.back(),
        },
      ]);
    } catch {
      Alert.alert('Error', 'No se pudo guardar el reporte.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Crear reporte</Text>
        <Text style={styles.subtitle}>
          Describe el problema ambiental que encontraste.
        </Text>

        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. Acumulación de basura"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe el problema..."
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Categoría</Text>

        {categorias.map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategoria(item)}
            style={[
              styles.option,
              categoria === item && styles.optionSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                categoria === item && styles.optionTextSelected,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}

        <Pressable style={styles.button} onPress={registrar}>
          <Text style={styles.buttonText}>Guardar reporte</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7F2',
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#203D2A',
  },
  subtitle: {
    color: '#647568',
    marginTop: 8,
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#203D2A',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
  },
  textArea: {
    height: 110,
    textAlignVertical: 'top',
  },
  option: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 9,
  },
  optionSelected: {
    backgroundColor: '#247A45',
  },
  optionText: {
    color: '#247A45',
    fontWeight: '600',
  },
  optionTextSelected: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#247A45',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});