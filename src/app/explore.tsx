import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  filtrarPorCategoria,
  obtenerReportes,
  Reporte,
} from '@/database/reportesService';

export default function TabTwoScreen() {
  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');

  const cargarReportes = async () => {
    const datos = categoriaSeleccionada === 'Todas'
      ? await obtenerReportes()
      : await filtrarPorCategoria(categoriaSeleccionada);

    setReportes(datos);
  };

  useEffect(() => {
    cargarReportes();
  }, [categoriaSeleccionada]);

  const categorias = ['Todas', 'Residuos', 'Agua', 'Contaminación'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Mis reportes</Text>
          <Text style={styles.subtitle}>
            Consulta los problemas ambientales registrados.
          </Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filtros}>
            {categorias.map((categoria) => (
              <Text
                key={categoria}
                onPress={() => setCategoriaSeleccionada(categoria)}
                style={[
                  styles.filtro,
                  categoriaSeleccionada === categoria && styles.filtroActivo,
                ]}
              >
                {categoria}
              </Text>
            ))}
          </View>
        </ScrollView>

        {reportes.length === 0 ? (
          <Text style={styles.vacio}>No hay reportes registrados.</Text>
        ) : (
          reportes.map((reporte) => (
            <View key={reporte.id} style={styles.card}>
              <Text style={styles.categoria}>{reporte.categoria}</Text>
              <Text style={styles.cardTitle}>{reporte.titulo}</Text>
              <Text style={styles.description}>{reporte.descripcion}</Text>
              <Text style={styles.fecha}>Fecha: {reporte.fecha}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7F2',
  },
  header: {
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#203D2A',
  },
  subtitle: {
    fontSize: 14,
    color: '#647568',
    marginTop: 8,
  },
  filtros: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  filtro: {
    backgroundColor: '#FFFFFF',
    color: '#247A45',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    overflow: 'hidden',
  },
  filtroActivo: {
    backgroundColor: '#247A45',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 18,
    borderRadius: 14,
  },
  categoria: {
    color: '#247A45',
    fontWeight: 'bold',
    fontSize: 13,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#203D2A',
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: '#647568',
    marginTop: 8,
  },
  fecha: {
    fontSize: 12,
    color: '#89958B',
    marginTop: 12,
  },
  vacio: {
    textAlign: 'center',
    color: '#647568',
    marginTop: 30,
  },
});