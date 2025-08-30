import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  ActivityIndicator,
  Alert,
  Dimensions,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    fetchMarsPhotos();
  }, []);

  const fetchMarsPhotos = async () => {
    try {
      const response = await fetch(
        'https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?earth_date=2015-6-3&api_key=x6fvvd4l05FBXFLVwheXSN3WfVzaXT0DmcztKSXg'
      );
      
      if (!response.ok) {
        throw new Error('Error en la respuesta de la API');
      }
      
      const data = await response.json();
      setPhotos(data.photos || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching photos:', error);
      Alert.alert('Error', 'No se pudieron cargar las fotos de Marte');
      setLoading(false);
    }
  };

  const openImageModal = (photo) => {
    setSelectedPhoto(photo);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedPhoto(null);
  };

  const renderPhoto = ({ item }) => (
    <TouchableOpacity
      style={styles.photoContainer}
      onPress={() => openImageModal(item)}
    >
      <Image source={{ uri: item.img_src }} style={styles.thumbnail} />
      <View style={styles.photoInfo}>
        <Text style={styles.photoTitle}>Sol {item.sol} • Foto #{item.id}</Text>
        <Text style={styles.photoSubtitle}>📷 {item.camera.full_name}</Text>
        <Text style={styles.cameraAbbr}>({item.camera.name})</Text>
        <Text style={styles.photoDate}>🗓️ Fecha terrestre: {item.earth_date}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ff6b35" />
        <Text style={styles.loadingText}>Cargando fotos de Marte...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Header mejorado */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.nasaLogo}>NASA</Text>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Exploración de Marte</Text>
            <Text style={styles.headerSubtitle}>Rover Curiosity • Sol 1000</Text>
            <Text style={styles.headerDate}>3 de Junio, 2015</Text>
          </View>
          <Text style={styles.roverEmoji}>🚀</Text>
        </View>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{photos.length}</Text>
            <Text style={styles.statLabel}>Fotos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>Activo</Text>
            <Text style={styles.statLabel}>Estado</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>Marte</Text>
            <Text style={styles.statLabel}>Ubicación</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={photos}
        renderItem={renderPhoto}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Desarrollado por</Text>
        <Text style={styles.footerName}>ANDY AQUINO</Text>
        <Text style={styles.footerCode}>0909-22-1669</Text>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalOverlay} onPress={closeModal}>
            <ScrollView contentContainerStyle={styles.modalScrollContent}>
              <View style={styles.modalContent}>
                {selectedPhoto && (
                  <>
                    <Image
                      source={{ uri: selectedPhoto.img_src }}
                      style={styles.fullImage}
                      resizeMode="contain"
                    />
                    <View style={styles.modalInfo}>
                      <Text style={styles.modalTitle}>
                        Sol {selectedPhoto.sol} • ID: {selectedPhoto.id}
                      </Text>
                      <Text style={styles.modalSubtitle}>
                        📷 Cámara: {selectedPhoto.camera.full_name}
                      </Text>
                      <Text style={styles.modalCameraType}>
                        Tipo: {selectedPhoto.camera.name}
                      </Text>
                      <Text style={styles.modalDate}>
                        🗓️ Fecha en la Tierra: {selectedPhoto.earth_date}
                      </Text>
                      <Text style={styles.modalRover}>
                        🤖 Rover: {selectedPhoto.rover.name}
                      </Text>
                      <Text style={styles.modalStatus}>
                        📡 Estado del Rover: {selectedPhoto.rover.status}
                      </Text>
                      <Text style={styles.modalDescription}>
                        Esta imagen fue capturada por el rover Curiosity durante su misión de exploración en Marte, proporcionando datos valiosos sobre la superficie marciana.
                      </Text>
                    </View>
                  </>
                )}
              </View>
            </ScrollView>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    backgroundColor: '#0d1117',
    paddingTop: Platform.OS === 'ios' ? 60 : StatusBar.currentHeight + 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#ff6b35',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    minHeight: Platform.OS === 'android' ? 140 : 120,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  nasaLogo: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ff6b35',
    fontFamily: Platform.select({
      ios: 'Helvetica-Bold',
      android: 'Roboto-Bold',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'Helvetica-Bold',
      android: 'Roboto-Bold',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#ff6b35',
    textAlign: 'center',
    marginTop: 2,
    fontFamily: Platform.select({
      ios: 'Helvetica',
      android: 'Roboto-Medium',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  headerDate: {
    fontSize: 11,
    color: '#888888',
    textAlign: 'center',
    marginTop: 2,
    fontFamily: Platform.select({
      ios: 'Helvetica-Light',
      android: 'Roboto-Light',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  roverEmoji: {
    fontSize: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#161b22',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff6b35',
    fontFamily: Platform.select({
      ios: 'Helvetica-Bold',
      android: 'Roboto-Bold',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  statLabel: {
    fontSize: 11,
    color: '#888888',
    marginTop: 2,
    fontFamily: Platform.select({
      ios: 'Helvetica-Light',
      android: 'Roboto-Light',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#333',
    marginHorizontal: 10,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  photoContainer: {
    backgroundColor: '#161b22',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  thumbnail: {
    width: '100%',
    height: 220,
    backgroundColor: '#21262d',
  },
  photoInfo: {
    padding: 16,
  },
  photoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 6,
    fontFamily: Platform.select({
      ios: 'Helvetica-Bold',
      android: 'Roboto-Bold',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  photoSubtitle: {
    fontSize: 13,
    color: '#ff6b35',
    marginBottom: 4,
    fontFamily: Platform.select({
      ios: 'Helvetica-Medium',
      android: 'Roboto-Medium',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  cameraAbbr: {
    fontSize: 11,
    color: '#7d8590',
    marginBottom: 6,
    fontStyle: 'italic',
    fontFamily: Platform.select({
      ios: 'Helvetica-LightOblique',
      android: 'Roboto-Italic',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  photoDate: {
    fontSize: 12,
    color: '#c9d1d9',
    fontFamily: Platform.select({
      ios: 'Helvetica',
      android: 'Roboto-Regular',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  loadingText: {
    color: '#ffffff',
    marginTop: 16,
    fontSize: 16,
    fontFamily: Platform.select({
      ios: 'Helvetica',
      android: 'Roboto-Regular',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0d1117',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderTopWidth: 2,
    borderTopColor: '#ff6b35',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#7d8590',
    marginBottom: 4,
    fontFamily: Platform.select({
      ios: 'Helvetica-Light',
      android: 'Roboto-Light',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  footerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ff6b35',
    marginBottom: 2,
    fontFamily: Platform.select({
      ios: 'Helvetica-Bold',
      android: 'Roboto-Bold',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  footerCode: {
    fontSize: 12,
    color: '#c9d1d9',
    fontFamily: Platform.select({
      ios: 'Courier',
      android: 'monospace',
      web: 'Consolas, Monaco, monospace',
    }),
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.97)',
  },
  modalOverlay: {
    flex: 1,
  },
  modalScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  modalContent: {
    width: width * 0.95,
    backgroundColor: '#161b22',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#ff6b35',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 20,
  },
  fullImage: {
    width: '100%',
    height: height * 0.55,
    backgroundColor: '#21262d',
  },
  modalInfo: {
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'Helvetica-Bold',
      android: 'Roboto-Bold',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  modalSubtitle: {
    fontSize: 15,
    color: '#ff6b35',
    marginBottom: 8,
    fontWeight: '600',
    fontFamily: Platform.select({
      ios: 'Helvetica-Medium',
      android: 'Roboto-Medium',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  modalCameraType: {
    fontSize: 13,
    color: '#7d8590',
    marginBottom: 8,
    fontFamily: Platform.select({
      ios: 'Helvetica',
      android: 'Roboto-Regular',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  modalDate: {
    fontSize: 14,
    color: '#c9d1d9',
    marginBottom: 6,
    fontFamily: Platform.select({
      ios: 'Helvetica',
      android: 'Roboto-Regular',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  modalRover: {
    fontSize: 14,
    color: '#c9d1d9',
    marginBottom: 6,
    fontFamily: Platform.select({
      ios: 'Helvetica',
      android: 'Roboto-Regular',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  modalStatus: {
    fontSize: 13,
    color: '#58a6ff',
    marginBottom: 12,
    fontFamily: Platform.select({
      ios: 'Helvetica-Medium',
      android: 'Roboto-Medium',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
  modalDescription: {
    fontSize: 13,
    color: '#8b949e',
    lineHeight: 18,
    textAlign: 'center',
    fontStyle: 'italic',
    fontFamily: Platform.select({
      ios: 'Helvetica-LightOblique',
      android: 'Roboto-Italic',
      web: 'system-ui, -apple-system, sans-serif',
    }),
  },
});