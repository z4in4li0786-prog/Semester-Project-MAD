
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  Image,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  white: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  green: '#1F883D',
  greenLight: '#DAFBE1',
  blue: '#0969DA',
  blueLight: '#DDF4FF',
  red: '#CF222E',
  dark: '#0D1117',
};

export default function DocumentsScreen({ route }) {
  const { employeeId, isAdminView } = route.params || {};

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const fetchDocuments = async () => {
    try {
      const url = isAdminView
        ? `/employees/${employeeId}/documents`
        : '/employees/documents/list';

      const response = await api.get(url);
      setDocuments(response.data);
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.message ||
          "Documents could not be loaded. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const pickImageAndUpload = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          "Permission Denied",
          "Allow photo library access to upload a document."
        );
        return;
      }

      const pickerResult = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.3,
        base64: true,
      });

      if (pickerResult.canceled) return;

      const asset = pickerResult.assets?.[0];

      if (!asset?.base64) {
        Alert.alert(
          "Upload Failed",
          "The selected image could not be read. Please choose another image."
        );
        return;
      }

      const mimeType = asset.mimeType?.startsWith('image/')
        ? asset.mimeType
        : 'image/jpeg';

      const base64Image = `data:${mimeType};base64,${asset.base64}`;
      const targetId = isAdminView ? employeeId : 'me';

      setUploading(true);

      await api.post(
        `/employees/${targetId}/documents`,
        {
          title: 'New Document',
          fileBase64: base64Image
        },
        {
          timeout: 60000,
        }
      );

      Alert.alert("Success", "Document upload ho gaya!");
      await fetchDocuments();

    } catch (error) {
      Alert.alert(
        "Upload Failed",
        error.response?.data?.message ||
          "The document could not be uploaded. Check your connection and try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Documents</Text>

        {!isAdminView && (
          <TouchableOpacity
            style={styles.uploadBtn}
            onPress={pickImageAndUpload}
            disabled={uploading}
            activeOpacity={0.8}
          >
            {uploading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.uploadBtnText}>
                + Upload document
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your files</Text>
          <Text style={styles.documentCount}>
            {documents.length} documents
          </Text>
        </View>

        <Text style={styles.helperText}>
          Tap a document to view and zoom.
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.green}
            style={styles.loader}
          />
        ) : documents.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              No documents yet
            </Text>
            <Text style={styles.emptyText}>
              Abhi tak koi document upload nahi kiya gaya.
            </Text>
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {documents.map((doc) => {
              const imageUri = doc.fileUrl
                ? (
                    doc.fileUrl.startsWith('data:image/')
                      ? doc.fileUrl
                      : `data:image/jpeg;base64,${doc.fileUrl}`
                  )
                : null;

              return (
                <TouchableOpacity
                  key={doc._id}
                  style={styles.docCardWrapper}
                  onPress={() => imageUri && setSelectedImage(imageUri)}
                  activeOpacity={0.8}
                >
                  <View style={styles.docCard}>
                    <View style={styles.iconPlaceholder}>
                      {imageUri ? (
                        <Image
                          source={{ uri: imageUri }}
                          style={styles.documentImage}
                        />
                      ) : (
                        <Text style={styles.documentIcon}>📄</Text>
                      )}
                    </View>

                    <Text style={styles.docTitle} numberOfLines={2}>
                      {doc.title}
                    </Text>

                    <Text style={styles.docDate}>
                      Added {new Date(doc.createdAt).toLocaleDateString(
                        'en-GB',
                        {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        }
                      )}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Full-screen Image Preview Modal */}
      <Modal
        visible={!!selectedImage}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalBackground}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setSelectedImage(null)}
            activeOpacity={0.8}
          >
            <Text style={styles.closeBtnText}>✕ Close</Text>
          </TouchableOpacity>

          {selectedImage && (
            <Image
              source={{ uri: selectedImage }}
              style={styles.fullImage}
              resizeMode="contain"
              onError={() =>
                Alert.alert("Error", "Image load nahi ho saki.")
              }
            />
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },

  uploadBtn: {
    backgroundColor: COLORS.green,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },

  uploadBtnText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },

  documentCount: {
    fontSize: 12,
    color: COLORS.secondary,
  },

  helperText: {
    color: COLORS.secondary,
    fontSize: 13,
    marginBottom: 18,
  },

  loader: {
    marginTop: 30,
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 24,
    alignItems: 'center',
    marginTop: 10,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },

  emptyText: {
    color: COLORS.secondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  docCardWrapper: {
    width: '48%',
    marginBottom: 14,
  },

  docCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 12,
  },

  iconPlaceholder: {
    backgroundColor: COLORS.blueLight,
    aspectRatio: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    overflow: 'hidden',
  },

  documentImage: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },

  documentIcon: {
    fontSize: 36,
  },

  docTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },

  docDate: {
    fontSize: 11,
    color: COLORS.secondary,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(13,17,23,0.96)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fullImage: {
    width: '100%',
    height: '80%',
  },

  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
    zIndex: 10,
  },

  closeBtnText: {
    fontWeight: '600',
    color: COLORS.red,
    fontSize: 13,
  },
});
