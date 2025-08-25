import React from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Linking } from "react-native";
import styles from "./LockerStyles";
import StepIndicator from "./StepIndicator";
import { pick, types, isCancel } from "@react-native-documents/picker";

export default function PolicyForm({
  currentStep,
  policyData,
  showWhosePolicyDropdown,
  showPolicyTypeDropdown,
  message,
  setPolicyData,
  setShowWhosePolicyDropdown,
  setShowPolicyTypeDropdown,
  handlePolicyNumberChange,
  handleRenewalDateChange,
  onSubmit,
  setCurrentStep,
}) {
  const selectDocument = async () => {
    try {
      const [file] = await pick({
        type: [types.pdf, types.images], // allowed types
      });
      setPolicyData((prev) => ({ ...prev, document: file }));
    } catch (err) {
      if (isCancel(err)) {
        console.log("User cancelled document picker");
      } else {
        console.error("Document picker error:", err);
        throw err;
      }
    }
  };

  return (
    <ScrollView
      style={styles.scrollContainer}
      keyboardShouldPersistTaps="always"
      keyboardDismissMode="interactive"
      contentContainerStyle={{ paddingBottom: 40 }}
      removeClippedSubviews={false}
    >
      <View style={styles.formContainer}>
        <StepIndicator currentStep={currentStep} />
        <Text style={styles.title}>Add Policy Details</Text>

        {/* Whose Policy */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Whose Policy</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowWhosePolicyDropdown(!showWhosePolicyDropdown);
              setShowPolicyTypeDropdown(false);
            }}
          >
            <Text style={styles.dropdownText}>
              {policyData.whosePolicy || "Select"}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
          {showWhosePolicyDropdown && (
            <View style={styles.dropdownMenu}>
              {["Self", "Spouse", "Child", "Parent"].map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setPolicyData((prev) => ({ ...prev, whosePolicy: option }));
                    setShowWhosePolicyDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Policy Type */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Policy Type</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowPolicyTypeDropdown(!showPolicyTypeDropdown);
              setShowWhosePolicyDropdown(false);
            }}
          >
            <Text style={styles.dropdownText}>
              {policyData.policyType || "Select"}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
          {showPolicyTypeDropdown && (
            <View style={styles.dropdownMenu}>
              {[
                "Health Insurance",
                "Life Insurance",
                "Motor Insurance",
                "Travel Insurance",
              ].map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setPolicyData((prev) => ({ ...prev, policyType: option }));
                    setShowPolicyTypeDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Policy Number */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Policy Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter policy number"
            value={policyData.policyNumber}
            onChangeText={handlePolicyNumberChange}
          />
        </View>

        {/* Renewal Date */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Next Renewal Date</Text>
          <TextInput
            style={styles.input}
            placeholder="DD/MM/YYYY"
            value={policyData.renewalDate}
            onChangeText={handleRenewalDateChange}
            keyboardType="numeric"
          />
        </View>

        {/* Upload Document */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Upload Policy Document</Text>
          <TouchableOpacity style={styles.uploadButton} onPress={selectDocument}>
            <Text style={styles.uploadButtonText}>
              {policyData.document
                ? `📄 ${policyData.document.name ?? "Selected Document"}`
                : "📎 Choose File (PDF or Image)"}
            </Text>
          </TouchableOpacity>
          {policyData.document?.uri ? (
            <TouchableOpacity
              style={[styles.uploadButton, { marginTop: 10 }]}
              onPress={() => Linking.openURL(policyData.document.uri)}
            >
              <Text style={styles.uploadButtonText}>Open Selected Document</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Message */}
        {message ? <Text style={styles.messageText}>{message}</Text> : null}

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
          <Text style={styles.submitButtonText}>Save Policy</Text>
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity onPress={() => setCurrentStep("otp")}>
          <Text style={styles.backText}>← Back to Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
