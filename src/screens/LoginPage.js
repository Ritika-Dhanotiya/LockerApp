import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import HomeTabs from "../navigation/HomeTabs";
import { useAuth } from "../context/AuthContext";

const LoginPage = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { setCurrentUser } = useAuth();

  // Hard-coded credentials
  const hardcodedEmail = "rit@gmail.com";
  const hardcodedPassword = "rit@123";

  const handleLogin = () => {
    if (email === "" || password === "") {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    const emailRule = /\S+@\S+\.\S+/;
    if (!emailRule.test(email)) {
      Alert.alert("Error", "Please enter a valid email");
      return;
    }

    if (email === hardcodedEmail && password === hardcodedPassword) {
      Alert.alert("Success", "Login Successful!", [
        {
          text: "OK",
          onPress: () => {
            setCurrentUser({ email, password });
            navigation.navigate("HomeTabs");
          },
        },
      ]);
    } else {
      Alert.alert("Error", "Invalid email or password");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.formWrapper}>
        <Text style={styles.heading}>Login</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Enter your email"
          style={styles.input}
          placeholderTextColor="#a3a3a3"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordWrapper}>
          <TextInput
            placeholder="Enter password"
            style={styles.passwordInput}
            placeholderTextColor="#a3a3a3"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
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

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        {/* Bottom Text Navigation */}
        <View style={styles.bottomTextWrapper}>
          <Text>
            Don't have an account?{" "}
            <Text
              style={styles.linkText}
              onPress={() => navigation.navigate("Signup")}
            >
              Sign Up
            </Text>
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#eef2f5",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  formWrapper: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    fontSize: 14,
    color: "#444",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
    borderRadius: 10,
    fontSize: 14,
    color: "#333",
    backgroundColor: "#fafafa",
  },
  passwordWrapper: {
    position: "relative",
    marginBottom: 14,
  },
  passwordInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 14,
    paddingVertical: 10,
    paddingRight: 40,
    borderRadius: 10,
    fontSize: 14,
    color: "#333",
    backgroundColor: "#fafafa",
  },
  iconWrapper: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  button: {
    backgroundColor: "#006A42",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
    shadowColor: "#004D31",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 7,
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  bottomTextWrapper: {
    marginTop: 16,
    alignItems: "center",
  },
  linkText: {
    color: "#006A42",
    fontWeight: "bold",
  },
});

export default LoginPage;
