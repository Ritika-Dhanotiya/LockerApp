import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Linking } from "react-native";
import styles from "./LockerStyles";
import StepIndicator from "./StepIndicator";

export default function SavedScreen({ currentStep, savedPolicies, setCurrentStep }) {
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.formContainer}>
        <StepIndicator currentStep={currentStep} />
        <Text style={styles.title}>Saved Policies</Text>
        {savedPolicies.length === 0 ? (
          <Text style={[styles.subtitle, { marginTop: 10 }]}>No policies saved yet.</Text>
        ) : (
          savedPolicies.map((p) => (
            <View key={p.id} style={styles.savedCard}>
              <Text style={styles.savedTitle}>{p.policyType} ({p.whosePolicy})</Text>
              <Text style={styles.savedRow}>Policy No: <Text style={styles.savedValue}>{p.policyNumber}</Text></Text>
              <Text style={styles.savedRow}>Renewal: <Text style={styles.savedValue}>{p.renewalDate}</Text></Text>
              {p.documentName ? (
                <TouchableOpacity onPress={() => p.documentUri && Linking.openURL(p.documentUri)}>
                  <Text style={styles.savedRow}>Document: <Text style={styles.savedValue}>{p.documentName}</Text></Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ))
        )}
        <TouchableOpacity onPress={() => setCurrentStep('info')}>
          <Text style={styles.backText}>← Back to Info</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


