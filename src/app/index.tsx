
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>EcoReporte</Text>
          <Text style={styles.subtitle}>
            Cuida tu ciudad, reporta los problemas.
          </Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>¡Hola!</Text>
          <Text style={styles.welcomeText}>
            Ayúdanos a mantener Cuenca limpia y segura.
          </Text>
        </View>

        <View style={styles.stats}>
          <Text style={styles.statsTitle}>Mis reportes</Text>
          <Text style={styles.statsNumber}>0</Text>
          <Text style={styles.statsDescription}>
            Reportes registrados
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Acciones principales</Text>

        <Pressable
          style={styles.action}
          onPress={() => router.push('/crear-reporte')}
        >
          <Text style={styles.actionTitle}>Crear reporte</Text>
          <Text style={styles.actionText}>
            Informa sobre un problema ambiental en tu sector.
          </Text>
        </Pressable>

        <Pressable
          style={styles.action}
          onPress={() => router.push('/explore')}
        >
          <Text style={styles.actionTitle}>Consultar reportes</Text>
          <Text style={styles.actionText}>
            Revisa los reportes que has registrado.
          </Text>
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
  header: {
    padding: 24,
    backgroundColor: '#247A45',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#E2F2E5',
    marginTop: 6,
  },
  welcome: {
    padding: 24,
  },
  welcomeTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#203D2A',
  },
  welcomeText: {
    fontSize: 15,
    color: '#647568',
    marginTop: 8,
  },
  stats: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 14,
  },
  statsTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#203D2A',
  },
  statsNumber: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#247A45',
    marginTop: 10,
  },
  statsDescription: {
    color: '#647568',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#203D2A',
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 12,
  },
  action: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 18,
    borderRadius: 14,
  },
  actionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#247A45',
  },
  actionText: {
    fontSize: 14,
    color: '#647568',
    marginTop: 6,
  },
});
