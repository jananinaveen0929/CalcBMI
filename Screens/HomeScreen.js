import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import InputField from '../Components/InputField';
import CustomButton from '../Components/CustomButton';

const HomeScreen = ({ navigation }) => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  const calculateBMI = () => {
    if (!weight || !height) {
      Alert.alert('Error', 'Please enter both weight and height');
      return;
    }

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (weightNum <= 0 || heightNum <= 0) {
      Alert.alert('Error', 'Please enter valid positive numbers');
      return;
    }

    const heightInMeters = heightNum / 100;
    const bmi = (weightNum / (heightInMeters * heightInMeters)).toFixed(1);

    let category = '';
    let color = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#3b82f6';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal';
      color = '#22c55e';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      color = '#f59e0b';
    } else {
      category = 'Obese';
      color = '#ef4444';
    }

    navigation.navigate('Result', {
      bmi,
      category,
      color,
      weight: weightNum,
      height: heightNum,
    });
  };

  const resetFields = () => {
    setWeight('');
    setHeight('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Calculate Your BMI</Text>
        <Text style={styles.subtitle}>Enter your weight and height below</Text>
      </View>

      <View style={styles.inputContainer}>
        <InputField
          label="Weight (kg)"
          value={weight}
          onChangeText={setWeight}
          placeholder="e.g., 70"
        />

        <InputField
          label="Height (cm)"
          value={height}
          onChangeText={setHeight}
          placeholder="e.g., 175"
        />
      </View>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="Calculate BMI"
          onPress={calculateBMI}
          style={styles.calculateButton}
        />

        <CustomButton
          title="Reset"
          onPress={resetFields}
          style={styles.resetButton}
          textStyle={styles.resetButtonText}
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>BMI Categories:</Text>
        <Text style={styles.infoText}>• Underweight: BMI &lt; 18.5</Text>
        <Text style={styles.infoText}>• Normal: BMI 18.5 - 24.9</Text>
        <Text style={styles.infoText}>• Overweight: BMI 25 - 29.9</Text>
        <Text style={styles.infoText}>• Obese: BMI ≥ 30</Text>
      </View>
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
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  inputContainer: {
    marginBottom: 20,
  },
  buttonContainer: {
    gap: 12,
  },
  calculateButton: {
    backgroundColor: '#6366f1',
  },
  resetButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  resetButtonText: {
    color: '#6366f1',
  },
  infoContainer: {
    marginTop: 30,
    backgroundColor: '#f8fafc',
    padding: 20,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 6,
    lineHeight: 20,
  },
});

export default HomeScreen;