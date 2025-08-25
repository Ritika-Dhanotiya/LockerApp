import React, { useState, useCallback, useRef } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useAuth } from "../context/AuthContext";
import DocumentPicker from '@react-native-documents/picker';
// Temporarily comment out DocumentPicker if causing issues
// import DocumentPicker from 'react-native-document-picker';

export default function LockerScreen() {
  const { currentUser } = useAuth();
  const [currentStep, setCurrentStep] = useState('info'); // 'info', 'otp', 'form', 'saved'
  const [otpData, setOtpData] = useState({
    userId: '',
    password: '',
    otp: '',
  });
  const [policyData, setPolicyData] = useState({
    whosePolicy: 'Self',
    policyType: 'Health Insurance',
    policyNumber: '',
    renewalDate: '',
    document: null,
  });
  const [showWhosePolicyDropdown, setShowWhosePolicyDropdown] = useState(false);
  const [showPolicyTypeDropdown, setShowPolicyTypeDropdown] = useState(false);
  const [message, setMessage] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [savedPolicies, setSavedPolicies] = useState([]);

  // Input refs for better keyboard navigation
  const userIdInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const otpInputRef = useRef(null);

  // Hard-coded OTP for testing
  const VALID_OTP = '123456';
  const TEST_PHONE = '6267388293';
  const renderStepIndicator = () => {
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
  };


  // Input handlers using useCallback to prevent re-rendering issues
  const handleUserIdChange = useCallback((text) => {
    setOtpData(prev => ({...prev, userId: text}));
  }, []);

  const handlePasswordChange = useCallback((text) => {
    setOtpData(prev => ({...prev, password: text}));
  }, []);

  const handleOtpChange = useCallback((text) => {
    setOtpData(prev => ({...prev, otp: text}));
  }, []);

  const handlePolicyNumberChange = useCallback((text) => {
    setPolicyData(prev => ({...prev, policyNumber: text}));
  }, []);

  const handleRenewalDateChange = useCallback((text) => {
    setPolicyData(prev => ({...prev, renewalDate: text}));
  }, []);

  // Real document picker
  const selectDocument = async () => {
    try {
      const file = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
      });
      setPolicyData(prev => ({ ...prev, document: file }));
      setMessage('Document selected successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      if (DocumentPicker.isCancel && DocumentPicker.isCancel(err)) {
        // user cancelled, ignore
        setMessage('');
      } else {
        setMessage('Failed to pick document');
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  // Send OTP function
  const sendOTP = () => {
    if (!otpData.userId || !otpData.password) {
      setMessage('Please fill all fields');
      return;
    }
    if (!currentUser) {
      setMessage('You must login first');
      return;
    }
    if (
      otpData.userId.trim().toLowerCase() !== currentUser.email.trim().toLowerCase() ||
      otpData.password !== currentUser.password
    ) {
      setMessage('Entered credentials do not match the logged-in user');
      return;
    }
    setOtpSent(true);
    setMessage(`OTP sent to ${TEST_PHONE}. Use OTP: ${VALID_OTP}`);
  };

  // Verify OTP function
  const verifyOTP = () => {
    if (otpData.otp === VALID_OTP) {
      setCurrentStep('form');
      setMessage('');
      setOtpSent(false);
    } else {
      setMessage('Invalid OTP. Please use: ' + VALID_OTP);
    }
  };

  // Step 1: Why Policy Locker is Important
  const renderInfoScreen = () => (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.infoContainer}>
        {renderStepIndicator()}
        <Text style={styles.title}>Why Policy Locker?</Text>
        
        <View style={styles.benefitItem}>
          <Text style={styles.benefitTitle}>🔒 Secure Storage</Text>
          <Text style={styles.benefitText}>
            Keep all your insurance policies safe and secure in one place
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitTitle}>📱 Easy Access</Text>
          <Text style={styles.benefitText}>
            Access your policies anytime, anywhere with just a few taps
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitTitle}>🔔 Renewal Reminders</Text>
          <Text style={styles.benefitText}>
            Never miss a renewal date with automatic notifications
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitTitle}>📄 Digital Copies</Text>
          <Text style={styles.benefitText}>
            Upload and store digital copies of your policy documents
          </Text>
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => setCurrentStep('otp')}
        >
          <Text style={styles.nextButtonText}>Continue to Login</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );

  // Step 2: OTP Login Screen
  const renderOTPScreen = () => (
    <ScrollView 
      style={styles.scrollContainer} 
      keyboardShouldPersistTaps="always"
      keyboardDismissMode="interactive"
      contentContainerStyle={{ paddingBottom: 40 }}
      removeClippedSubviews={false}
    >
      <View style={styles.formContainer}>
        {renderStepIndicator()}
        <Text style={styles.title}>Secure Login</Text>
        <Text style={styles.subtitle}>Enter your details to access Policy Locker</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>User ID / Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your User ID or Email"
            value={otpData.userId}
            onChangeText={handleUserIdChange}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            textContentType="username"
            returnKeyType="next"
            blurOnSubmit={false}
            ref={userIdInputRef}
            autoComplete="off"
            importantForAutofill="no"
            underlineColorAndroid="transparent"
            disableFullscreenUI={true}
            onSubmitEditing={() => {
              if (passwordInputRef.current) {
                passwordInputRef.current.focus();
              }
            }}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordWrapper}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              value={otpData.password}
              onChangeText={handlePasswordChange}
              textContentType="password"
              returnKeyType={otpSent ? "next" : "send"}
              blurOnSubmit={false}
              ref={passwordInputRef}
              autoComplete="off"
              importantForAutofill="no"
              underlineColorAndroid="transparent"
              disableFullscreenUI={true}
              onSubmitEditing={() => {
                if (otpSent) {
                  if (otpInputRef.current) {
                    otpInputRef.current.focus();
                  }
                } else {
                  sendOTP();
                }
              }}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.iconWrapper}
            >
              <Icon
                name={showPassword ? "visibility" : "visibility-off"}
                size={24}
                color="#006A42"
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.otpButton}
          onPress={sendOTP}
        >
          <Text style={styles.otpButtonText}>
            {otpSent ? 'Resend OTP' : 'Send OTP'}
          </Text>
        </TouchableOpacity>

        {message ? (
          <Text style={styles.messageText}>{message}</Text>
        ) : null}

        {otpSent && (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter OTP</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter 6-digit OTP"
              keyboardType="numeric"
              maxLength={6}
              value={otpData.otp}
              onChangeText={handleOtpChange}
              returnKeyType="done"
              ref={otpInputRef}
              autoComplete="one-time-code"
              importantForAutofill="no"
              underlineColorAndroid="transparent"
              disableFullscreenUI={true}
              onSubmitEditing={verifyOTP}
            />
          </View>
        )}

        {otpSent && (
          <TouchableOpacity
            style={styles.loginButton}
            onPress={verifyOTP}
          >
            <Text style={styles.loginButtonText}>Verify & Login</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={() => setCurrentStep('info')}>
          <Text style={styles.backText}>← Back to Info</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // Step 3: Policy Details Form
  const renderPolicyForm = () => (
    <ScrollView 
      style={styles.scrollContainer} 
      keyboardShouldPersistTaps="always"
      keyboardDismissMode="interactive"
      contentContainerStyle={{ paddingBottom: 40 }}
      removeClippedSubviews={false}
    >
      <View style={styles.formContainer}>
        {renderStepIndicator()}
        <Text style={styles.title}>Add Policy Details</Text>

        {/* Whose Policy Dropdown */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Whose Policy</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowWhosePolicyDropdown(!showWhosePolicyDropdown);
              setShowPolicyTypeDropdown(false);
            }}
          >
            <Text style={styles.dropdownText}>{policyData.whosePolicy}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
          
          {showWhosePolicyDropdown && (
            <View style={styles.dropdownMenu}>
              {['Self', 'Spouse', 'Child', 'Parent'].map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setPolicyData(prev => ({...prev, whosePolicy: option}));
                    setShowWhosePolicyDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Policy Type Dropdown */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Policy Type</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setShowPolicyTypeDropdown(!showPolicyTypeDropdown);
              setShowWhosePolicyDropdown(false);
            }}
          >
            <Text style={styles.dropdownText}>{policyData.policyType}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
          
          {showPolicyTypeDropdown && (
            <View style={styles.dropdownMenu}>
              {['Health Insurance', 'Life Insurance', 'Motor Insurance', 'Travel Insurance'].map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setPolicyData(prev => ({...prev, policyType: option}));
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

        {/* Next Renewal Date */}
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
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={selectDocument}
          >
            <Text style={styles.uploadButtonText}>
              {policyData.document ? 
                `📄 ${policyData.document.name || 'Document Selected'}` : 
                '📎 Choose File (PDF or Image)'
              }
            </Text>
          </TouchableOpacity>
        </View>

        {message ? (
          <Text style={styles.messageText}>{message}</Text>
        ) : null}

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => {
            if (policyData.policyNumber && policyData.renewalDate) {
              setMessage('✅ Policy details saved successfully!');
              setSavedPolicies(prev => [
                ...prev,
                {
                  id: Date.now().toString(),
                  whosePolicy: policyData.whosePolicy,
                  policyType: policyData.policyType,
                  policyNumber: policyData.policyNumber,
                  renewalDate: policyData.renewalDate,
                  documentName: policyData.document?.name || null,
                },
              ]);
              setTimeout(() => {
                setCurrentStep('saved');
                setMessage('');
                // Reset form
                setPolicyData({
                  whosePolicy: 'Self',
                  policyType: 'Health Insurance',
                  policyNumber: '',
                  renewalDate: '',
                  document: null,
                });
                setOtpData({
                  userId: '',
                  password: '',
                  otp: '',
                });
                setOtpSent(false);
              }, 2000);
            } else {
              setMessage('❌ Please fill all required fields');
            }
          }}
        >
          <Text style={styles.submitButtonText}>Save Policy</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCurrentStep('otp')}>
          <Text style={styles.backText}>← Back to Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // Step 4: Saved Policies
  const renderSavedScreen = () => (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.formContainer}>
        {renderStepIndicator()}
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
                <Text style={styles.savedRow}>Document: <Text style={styles.savedValue}>{p.documentName}</Text></Text>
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

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {currentStep === 'info' && renderInfoScreen()}
        {currentStep === 'otp' && renderOTPScreen()}
        {currentStep === 'form' && renderPolicyForm()}
        {currentStep === 'saved' && renderSavedScreen()}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff" 
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  infoContainer: {
    padding: 20,
    paddingTop: 40,
  },
  formContainer: {
    padding: 20,
    paddingTop: 40,
  },
  title: { 
    fontSize: 28,
    fontWeight: "700", 
    color: "#006A42",
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  benefitItem: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  benefitTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006A42',
    marginBottom: 8,
  },
  benefitText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: '#2BB789',
    padding: 15,
    borderRadius: 25,
    marginTop: 30,
    elevation: 3,
  },
  nextButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
    zIndex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#006A42',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  passwordWrapper: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 40,
  },
  iconWrapper: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  savedCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  savedTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#006A42',
    marginBottom: 6,
  },
  savedRow: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  savedValue: {
    color: '#222',
    fontWeight: '600',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#2BB789',
  },
  dropdownMenu: {
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 5,
    marginTop: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 1000,
  },
  dropdownOption: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333',
  },
  otpButton: {
    backgroundColor: '#006A42',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  otpButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: '#2BB789',
    padding: 15,
    borderRadius: 25,
    marginTop: 10,
    elevation: 3,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  uploadButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#2BB789',
    borderStyle: 'dashed',
    elevation: 1,
  },
  uploadButtonText: {
    fontSize: 16,
    color: '#2BB789',
    textAlign: 'center',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#2BB789',
    padding: 15,
    borderRadius: 25,
    marginTop: 20,
    elevation: 3,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backText: {
    fontSize: 14,
    color: '#2BB789',
    textAlign: 'center',
    marginTop: 15,
    fontWeight: '600',
  },
  messageText: {
    fontSize: 14,
    color: '#006A42',
    textAlign: 'center',
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#E8F5E8',
    borderRadius: 8,
    fontWeight: '500',
  },
  stepContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  stepItem: {
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#CDE9DE',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4FBF8',
  },
  stepCircleActive: {
    borderColor: '#2BB789',
    backgroundColor: '#DFF6EE',
  },
  stepIndex: {
    fontSize: 12,
    color: '#7BAA98',
    fontWeight: '600',
  },
  stepIndexActive: {
    color: '#006A42',
  },
  stepLabel: {
    marginTop: 6,
    fontSize: 12,
    color: '#8a8a8a',
    fontWeight: '500',
  },
  stepLabelActive: {
    color: '#006A42',
  },
});