import React from "react";
import { View, Text } from "react-native";
import styles from "./LockerStyles";

export default function StepIndicator({ currentStep }) {
  const steps = [
    { key: 'info', label: 'Info' },
    { key: 'otp', label: 'Login' },
    { key: 'form', label: 'Policy' },
    { key: 'saved', label: 'Saved' },
  ];

  return (
    <View style={styles.stepContainer}>
      {steps.map((step, index) => {
        const isActive = currentStep === step.key;
        return (
          <View key={step.key} style={styles.stepItem}>
            <View style={[styles.stepCircle, isActive && styles.stepCircleActive]}>
              <Text style={[styles.stepIndex, isActive && styles.stepIndexActive]}>{index + 1}</Text>
            </View>
            <Text style={[styles.stepLabel, isActive && styles.stepLabelActive]}>{step.label}</Text>
          </View>
        );
      })}
    </View>
  );
}


