import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const [keepCount, setKeepCount] = useState(0);
  const [deleteCount, setDeleteCount] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={[styles.statNumber, { color: '#4CAF50' }]}>{keepCount}</Text>
          <Text style={styles.statLabel}>Keep</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statNumber, { color: '#F44336' }]}>{deleteCount}</Text>
          <Text style={styles.statLabel}>Delete</Text>
        </View>
      </View>

      <View style={styles.cardContainer}>
        <View style={styles.photoCard}>
          <Image 
            source={{ uri: 'https://picsum.photos/seed/picsum/400/600' }} 
            style={styles.image} 
          />
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.buttonKeep]} 
            onPress={() => setKeepCount(keepCount + 1)}
          >
            <Text style={styles.buttonText}>KEEP</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.buttonDelete]} 
            onPress={() => setDeleteCount(deleteCount + 1)}
          >
            <Text style={styles.buttonText}>DELETE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginVertical: 20 },
  statBox: { alignItems: 'center', backgroundColor: '#FFF', padding: 12, borderRadius: 15, width: '40%', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  statNumber: { fontSize: 22, fontWeight: 'bold' },
  statLabel: { fontSize: 11, color: '#8E8E93', textTransform: 'uppercase' },
  cardContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  photoCard: { width: width * 0.85, height: '85%', backgroundColor: '#FFF', borderRadius: 25, overflow: 'hidden', elevation: 5, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 15 },
  image: { width: '100%', height: '100%' },
  footer: { height: 100, justifyContent: 'center', alignItems: 'center' },
  buttonContainer: { flexDirection: 'row', gap: 20 },
  button: { paddingVertical: 15, paddingHorizontal: 35, borderRadius: 30, minWidth: 130, alignItems: 'center' },
  buttonKeep: { backgroundColor: '#4CAF50' },
  buttonDelete: { backgroundColor: '#F44336' },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});