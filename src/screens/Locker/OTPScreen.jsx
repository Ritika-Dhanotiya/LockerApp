import React, { useRef } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import styles from "./LockerStyles";
import StepIndicator from "./StepIndicator";

export default function OTPScreen({
  currentStep,
  otpData,
  showPassword,
  otpSent,
  message,
  setShowPassword,
  handleUserIdChange,
  handlePasswordChange,
  handleOtpChange,
  sendOTP,
  verifyOTP,
  setCurrentStep,
}) {
  const userIdInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const otpInputRef = useRef(null);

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
        <Text style={styles.title}>Secure Login</Text>
        <Text style={styles.subtitle}>Enter your details to access Policy Locker</Text>

        <View style={styles.authCard}>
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
          <>
          <Text style={styles.otpInfo}>We sent a 6-digit code to your registered phone.</Text>
          <Text style={styles.resendHint}>Didn’t receive it? Tap Resend OTP.</Text>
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
          </>
        )}

        {otpSent && (
          <TouchableOpacity
            style={styles.loginButton}
            onPress={verifyOTP}
          >
            <Text style={styles.loginButtonText}>Verify & Login</Text>
          </TouchableOpacity>
        )}

        </View>
        <TouchableOpacity onPress={() => setCurrentStep('info')}>
          <Text style={styles.backText}>← Back to Info</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


