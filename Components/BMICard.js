import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BMICard = ({ bmi, category, color }) => {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <Text style={styles.bmiLabel}>Your BMI</Text>
      <Text style={styles.bmiValue}>{bmi}</Text>
      <Text style={styles.category}>{category}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginVertical: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  bmiLabel: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 10,
    fontWeight: '500',
  },
  bmiValue: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  category: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
});

export default BMICard;