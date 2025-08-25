import React, { useState, useCallback, useEffect } from "react";
import { KeyboardAvoidingView, Platform, View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import styles from "./Locker/LockerStyles";
import InfoScreen from "./Locker/InfoScreen";
import OTPScreen from "./Locker/OTPScreen";
import PolicyForm from "./Locker/PolicyForm";
import SavedScreen from "./Locker/SavedScreen";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function LockerScreen() {
  const { currentUser, setCurrentUser } = useAuth();
  const [currentStep, setCurrentStep] = useState('info');
  const [lockerLoggedIn, setLockerLoggedIn] = useState(false);
  const [otpData, setOtpData] = useState({ userId: '', password: '', otp: '' });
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

  const VALID_OTP = '123456';
  const TEST_PHONE = '6267388293';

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

  const verifyOTP = () => {
    if (otpData.otp === VALID_OTP) {
      setLockerLoggedIn(true);
      setCurrentStep('form');
      setMessage('');
      setOtpSent(false);
    } else {
      setMessage('Invalid OTP. Please use: ' + VALID_OTP);
    }
  };

  const handleSavePolicy = () => {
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
          documentUri: policyData.document?.uri || null,
        },
      ]);
      setTimeout(() => {
        setCurrentStep('saved');
        setMessage('');
        setPolicyData({
          whosePolicy: 'Self',
          policyType: 'Health Insurance',
          policyNumber: '',
          renewalDate: '',
          document: null,
        });
        setOtpData({ userId: '', password: '', otp: '' });
        setOtpSent(false);
      }, 2000);
    } else {
      setMessage('❌ Please fill all required fields');
    }
  };

  // If already logged in, skip OTP step nagging; default to info and allow flow
  useEffect(() => {
    if (lockerLoggedIn && currentStep === 'otp') {
      setCurrentStep('form');
    }
  }, [lockerLoggedIn, currentStep]);

  const handleLockerLogout = () => {
    setLockerLoggedIn(false);
    setCurrentStep('info');
    setOtpData({ userId: '', password: '', otp: '' });
    setOtpSent(false);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Policy Locker</Text>
        <View style={styles.headerActions}>
          <Icon name="person" size={24} color="#006A42" style={styles.headerIcon} />
          {lockerLoggedIn && (
            <TouchableOpacity onPress={handleLockerLogout} style={styles.headerIcon}>
              <Icon name="logout" size={24} color="#D00" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {currentStep === 'info' && (
          <InfoScreen
            currentStep={currentStep}
            onContinue={() => setCurrentStep(lockerLoggedIn ? 'form' : 'otp')}
          />
        )}
        {currentStep === 'otp' && (
          <OTPScreen
            currentStep={currentStep}
            otpData={otpData}
            showPassword={showPassword}
            otpSent={otpSent}
            message={message}
            setShowPassword={setShowPassword}
            handleUserIdChange={handleUserIdChange}
            handlePasswordChange={handlePasswordChange}
            handleOtpChange={handleOtpChange}
            sendOTP={sendOTP}
            verifyOTP={verifyOTP}
            setCurrentStep={setCurrentStep}
          />
        )}
        {currentStep === 'form' && (
          <PolicyForm
            currentStep={currentStep}
            policyData={policyData}
            showWhosePolicyDropdown={showWhosePolicyDropdown}
            showPolicyTypeDropdown={showPolicyTypeDropdown}
            message={message}
            setPolicyData={setPolicyData}
            setShowWhosePolicyDropdown={setShowWhosePolicyDropdown}
            setShowPolicyTypeDropdown={setShowPolicyTypeDropdown}
            handlePolicyNumberChange={handlePolicyNumberChange}
            handleRenewalDateChange={handleRenewalDateChange}
            onSubmit={handleSavePolicy}
            setCurrentStep={setCurrentStep}
          />
        )}
        {currentStep === 'saved' && (
          <SavedScreen
            currentStep={currentStep}
            savedPolicies={savedPolicies}
            setCurrentStep={setCurrentStep}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}