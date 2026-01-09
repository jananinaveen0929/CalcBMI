import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import BMICard from '../Components/BMICard';
import CustomButton from '../Components/CustomButton';

const ResultScreen = ({ route, navigation }) => {
  const { bmi, category, color, weight, height } = route.params;

  const getAdvice = () => {
    if (bmi < 18.5) {
      return 'You may want to gain some weight. Consult with a healthcare provider for a proper nutrition plan.';
    } else if (bmi >= 18.5 && bmi < 25) {
      return 'Great! You have a healthy weight. Keep maintaining your current lifestyle.';
    } else if (bmi >= 25 && bmi < 30) {
      return 'You may want to lose some weight. Regular exercise and a balanced diet can help.';
    } else {
      return 'Consider consulting a healthcare provider for a weight management plan.';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <BMICard bmi={bmi} category={category} color={color} />

      <View style={styles.detailsContainer}>
        <Text style={styles.detailsTitle}>Your Measurements</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Weight:</Text>
          <Text style={styles.detailValue}>{weight} kg</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Height:</Text>
          <Text style={styles.detailValue}>{height} cm</Text>
        </View>
      </View>

      <View style={styles.adviceContainer}>
        <Text style={styles.adviceTitle}>Health Advice</Text>
        <Text style={styles.adviceText}>{getAdvice()}</Text>
      </View>

      <CustomButton
        title="Calculate Again"
        onPress={() => navigation.goBack()}
        style={styles.button}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
  },
  detailsContainer: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 16,
    color: '#64748b',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  adviceContainer: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  adviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },
  adviceText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#6366f1',
  },
});

export default ResultScreen;