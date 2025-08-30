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
      const data = await response.json();
      setPhotos(data.photos);
      setLoading(false);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar las fotos');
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
        <Text style={styles.photoTitle}>Sol: {item.sol}</Text>
        <Text style={styles.photoSubtitle}>{item.camera.full_name}</Text>
        <Text style={styles.photoDate}>{item.earth_date}</Text>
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
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🚀 NASA Mars Photos</Text>
        <Text style={styles.headerSubtitle}>Curiosity Rover - 3 Jun 2015</Text>
      </View>

      <FlatList
        data={photos}
        renderItem={renderPhoto}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalOverlay} onPress={closeModal}>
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
                      Sol {selectedPhoto.sol} - ID: {selectedPhoto.id}
                    </Text>
                    <Text style={styles.modalSubtitle}>
                      {selectedPhoto.camera.full_name}
                    </Text>
                    <Text style={styles.modalDate}>
                      📅 {selectedPhoto.earth_date}
                    </Text>
                    <Text style={styles.modalRover}>
                      🤖 {selectedPhoto.rover.name}
                    </Text>
                  </View>
                </>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#ff6b35',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ff6b35',
    textAlign: 'center',
    marginTop: 5,
  },
  listContainer: {
    padding: 16,
  },
  photoContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  thumbnail: {
    width: '100%',
    height: 200,
    backgroundColor: '#2a2a2a',
  },
  photoInfo: {
    padding: 12,
  },
  photoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  photoSubtitle: {
    fontSize: 12,
    color: '#ff6b35',
    marginTop: 4,
  },
  photoDate: {
    fontSize: 11,
    color: '#888888',
    marginTop: 2,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
  },
  loadingText: {
    color: '#ffffff',
    marginTop: 16,
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ff6b35',
  },
  fullImage: {
    width: '100%',
    height: height * 0.5,
    backgroundColor: '#2a2a2a',
  },
  modalInfo: {
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#ff6b35',
    marginBottom: 4,
  },
  modalDate: {
    fontSize: 13,
    color: '#cccccc',
    marginBottom: 4,
  },
  modalRover: {
    fontSize: 13,
    color: '#cccccc',
  },
});