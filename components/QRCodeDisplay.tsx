import { Image } from 'expo-image';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface QRCodeData {
  qr_id: string;
  qr_data: string;
  qr_image: string | null;
  order: number;
  ticket: number | null;
  generated_at: string | null;
}

interface QRCodeDisplayProps {
  qrCodes: QRCodeData[];
  orderId: number;
  onRefresh?: () => void;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ 
  qrCodes, 
  orderId, 
  onRefresh 
}) => {
  const [generatingImages, setGeneratingImages] = useState(false);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const generateQRImage = async (qrData: string, qrId: string) => {
    // This function can be used to generate QR images on the frontend
    // For now, we'll just display the QR data
    console.log(`Generating QR image for ${qrId}: ${qrData}`);
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    }
  };

  const copyToClipboard = (text: string) => {
    // In a real app, you'd use a clipboard library
    Alert.alert('Copied!', 'QR code data copied to clipboard');
  };

  if (!qrCodes || qrCodes.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No QR codes found for this order</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
          <Text style={styles.refreshButtonText}>Refresh</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Order #{orderId} - QR Codes</Text>
        <Text style={styles.subtitle}>
          {qrCodes.length} QR code{qrCodes.length !== 1 ? 's' : ''} generated
        </Text>
      </View>

      {qrCodes.map((qrCode, index) => (
        <View key={qrCode.qr_id} style={styles.qrCard}>
          <View style={styles.qrHeader}>
            <Text style={styles.qrTitle}>
              {qrCode.ticket ? `Ticket #${qrCode.ticket}` : 'Order QR Code'}
            </Text>
            <Text style={styles.qrDate}>
              Generated: {formatDate(qrCode.generated_at)}
            </Text>
          </View>

          <View style={styles.qrContent}>
            {/* QR Code Display */}
            <View style={styles.qrCodeContainer}>
              {qrCode.qr_image ? (
                <Image
                  source={{ uri: qrCode.qr_image }}
                  style={styles.qrImage}
                  contentFit="contain"
                />
              ) : (
                <View style={styles.qrCodePlaceholder}>
                  <Text style={styles.qrPlaceholderText}>QR Code</Text>
                  <Text style={styles.qrPlaceholderSubtext}>Tap to view data</Text>
                </View>
              )}
            </View>

            {/* QR Code Data */}
            <View style={styles.qrDataContainer}>
              <Text style={styles.qrDataLabel}>QR Code Data:</Text>
              <TouchableOpacity
                style={styles.qrDataBox}
                onPress={() => copyToClipboard(qrCode.qr_data)}
              >
                <Text style={styles.qrDataText} numberOfLines={3}>
                  {qrCode.qr_data}
                </Text>
                <Text style={styles.copyHint}>Tap to copy</Text>
              </TouchableOpacity>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => copyToClipboard(qrCode.qr_data)}
              >
                <Text style={styles.actionButtonText}>Copy Data</Text>
              </TouchableOpacity>
              
              {!qrCode.qr_image && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.generateButton]}
                  onPress={() => generateQRImage(qrCode.qr_data, qrCode.qr_id)}
                  disabled={generatingImages}
                >
                  {generatingImages ? (
                    <ActivityIndicator size="small" color="white" />
                  ) : (
                    <Text style={styles.actionButtonText}>Generate Image</Text>
                  )}
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
        <Text style={styles.refreshButtonText}>Refresh QR Codes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  qrCard: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  qrHeader: {
    marginBottom: 15,
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  qrDate: {
    fontSize: 14,
    color: '#666',
  },
  qrContent: {
    alignItems: 'center',
  },
  qrCodeContainer: {
    marginBottom: 20,
  },
  qrImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
  },
  qrCodePlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: 'white',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  qrPlaceholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  qrPlaceholderSubtext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  qrDataContainer: {
    width: '100%',
    marginBottom: 20,
  },
  qrDataLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  qrDataBox: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  qrDataText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'monospace',
    marginBottom: 5,
  },
  copyHint: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  actionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  generateButton: {
    backgroundColor: '#34C759',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  refreshButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default QRCodeDisplay;
