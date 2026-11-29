import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';

export default function App() {
  const [balance, setBalance] = useState(5000); // Starting test balance (₦5,000)

  const services = [
    { id: '1', name: 'Airtime', icon: '📱', desc: 'Instant top-up' },
    { id: '2', name: 'Mobile Data', icon: '🌐', desc: 'Cheap bundles' },
    { id: '3', name: 'Electricity', icon: '⚡', desc: 'Prepaid tokens' },
    { id: '4', name: 'TV Decoder', icon: '📺', desc: 'DStv, GOtv, Startimes' },
    { id: '5', name: 'Gift Cards', icon: '🎁', desc: 'Buy & Redeem' },
    { id: '6', name: 'Gaming Store', icon: '🎮', desc: 'Games & Gear' },
  ];

  const handleFundWallet = () => {
    setBalance(balance + 1000);
    Alert.alert('Wallet Funded!', '₦1,000 test funds added to your wallet.');
  };

  const handleServicePress = (serviceName) => {
    Alert.alert(serviceName, `Opening ${serviceName} screen...`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Text style={styles.greeting}>Welcome back 👋</Text>
        <Text style={styles.subtitle}>Pay bills, game & live easier</Text>

        {/* Wallet Card */}
        <View style={styles.walletCard}>
          <Text style={styles.walletLabel}>Available Balance</Text>
          <Text style={styles.walletAmount}>₦{balance.toLocaleString()}</Text>
          <TouchableOpacity style={styles.fundButton} onPress={handleFundWallet}>
            <Text style={styles.fundButtonText}>+ Fund Wallet (Test)</Text>
          </TouchableOpacity>
        </View>

        {/* Services Grid */}
        <Text style={styles.sectionTitle}>Quick Services</Text>
        <View style={styles.grid}>
          {services.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => handleServicePress(item.name)}
            >
              <Text style={styles.cardIcon}>{item.icon}</Text>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Daily Life Tip */}
        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>💡 Daily Life Hack</Text>
          <Text style={styles.tipText}>
            Buy monthly data bundles instead of daily plans to save up to 40% on internet costs.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  scrollContent: { padding: 20, paddingTop: 40 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 20 },
  walletCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  walletLabel: { color: '#94A3B8', fontSize: 14 },
  walletAmount: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold', marginVertical: 8 },
  fundButton: {
    backgroundColor: '#10B981',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  fundButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 12 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },
  cardIcon: { fontSize: 28, marginBottom: 8 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937' },
  cardDesc: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  tipBox: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 16,
    marginTop: 10,
  },
  tipTitle: { fontWeight: 'bold', color: '#92400E', marginBottom: 4 },
  tipText: { color: '#78350F', fontSize: 13, lineHeight: 18 },
});

