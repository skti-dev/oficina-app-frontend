import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from "react-native";
import { updatePassword, getAuth } from "firebase/auth";
import { Ionicons } from "@expo/vector-icons";
import { validatePassword } from "../utils/validations";
import PasswordRequirements from "./PasswordRequirements";
import PropTypes from "prop-types";
import { resetFlagSenhaCliente } from "../services/clienteService";
import { resetFlagSenhaOficina } from "../services/oficinaService";
import { useUser } from "../contexts/UserContext";
import { COLORS } from "../constants/colors";

RedefinirSenha.propTypes = {
  navigation: PropTypes.object.isRequired,
  sendTo: PropTypes.string.isRequired,
  origin: PropTypes.string.isRequired,
};

export default function RedefinirSenha({ navigation, sendTo, origin }) {
  const auth = getAuth();
  const user = auth.currentUser;

  const { setUser } = useUser();

  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Verificações individuais da senha
  const hasMinLength = senha.length >= 8;
  const hasUpperCase = /[A-Z]/.test(senha);
  const hasLowerCase = /[a-z]/.test(senha);
  const hasNumber = /\d/.test(senha);
  const hasSpecialChar = /[@$!%*?&]/.test(senha);

  const isPasswordValid = validatePassword(senha);
  const passwordsMatch = senha === confirmarSenha && senha.length > 0;

  const handleRedefinirSenha = async () => {
    if (!senha || !confirmarSenha) {
      Alert.alert(
        "Campos obrigatórios",
        "Por favor, preencha todos os campos."
      );
      return;
    }

    if (!isPasswordValid) {
      Alert.alert(
        "Senha inválida",
        "A senha não atende aos requisitos mínimos."
      );
      return;
    }

    if (!passwordsMatch) {
      Alert.alert("Senhas diferentes", "As senhas não coincidem.");
      return;
    }

    try {
      setLoading(true);

      await updatePassword(user, senha);
      if (origin === "cliente") {
        await resetFlagSenhaCliente();
      } else {
        await resetFlagSenhaOficina();
      }

      setUser((prevUser) => ({
        ...prevUser,
        resetPassword: false,
      }));

      Alert.alert("Sucesso!", "Sua senha foi redefinida com sucesso.", [
        { text: "OK", onPress: () => navigation.navigate(sendTo) },
      ]);
    } catch (error) {
      console.error("Erro ao redefinir senha:", error);
      Alert.alert(
        "Erro",
        "Não foi possível redefinir a senha. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.brandName}>AutoPrime</Text>
          </View>

          {/* Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Redefinir Senha</Text>
            <Text style={styles.description}>
              Crie uma nova senha segura que atenda aos requisitos de segurança
              abaixo.
            </Text>
          </View>

          {/* Campo Nova Senha */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nova Senha *</Text>
            <View
              style={[
                styles.passwordInputContainer,
                senha.length > 0 && !isPasswordValid && styles.inputError,
                senha.length > 0 && isPasswordValid && styles.inputSuccess,
              ]}
            >
              <TextInput
                placeholder="Digite sua nova senha"
                placeholderTextColor={COLORS.textDisabled}
                secureTextEntry={!showPassword}
                value={senha}
                onChangeText={setSenha}
                style={styles.passwordInput}
                autoCapitalize="none"
                textContentType="newPassword"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Requisitos da Senha */}
          <PasswordRequirements />

          {/* Checklist de Validação */}
          <View style={styles.checklistContainer}>
            <Text style={styles.checklistTitle}>Status dos Requisitos</Text>
            <View style={styles.checklistItems}>
              <ChecklistItem
                text="Mínimo de 8 caracteres"
                isValid={hasMinLength}
              />
              <ChecklistItem
                text="Pelo menos uma letra maiúscula"
                isValid={hasUpperCase}
              />
              <ChecklistItem
                text="Pelo menos uma letra minúscula"
                isValid={hasLowerCase}
              />
              <ChecklistItem text="Pelo menos um número" isValid={hasNumber} />
              <ChecklistItem
                text="Pelo menos um caractere especial (@$!%*?&)"
                isValid={hasSpecialChar}
              />
            </View>
          </View>

          {/* Campo Confirmar Senha */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirmar Nova Senha *</Text>
            <View
              style={[
                styles.passwordInputContainer,
                confirmarSenha.length > 0 &&
                  !passwordsMatch &&
                  styles.inputError,
                confirmarSenha.length > 0 &&
                  passwordsMatch &&
                  styles.inputSuccess,
              ]}
            >
              <TextInput
                placeholder="Confirme sua nova senha"
                placeholderTextColor={COLORS.textDisabled}
                secureTextEntry={!showConfirmPassword}
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                style={styles.passwordInput}
                autoCapitalize="none"
                textContentType="newPassword"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-off" : "eye"}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>
            {confirmarSenha.length > 0 && !passwordsMatch && (
              <Text style={styles.errorText}>As senhas não coincidem</Text>
            )}
          </View>

          {/* Botão de Redefinir */}
          <TouchableOpacity
            style={[
              styles.button,
              (!isPasswordValid || !passwordsMatch || loading) &&
                styles.buttonDisabled,
            ]}
            onPress={handleRedefinirSenha}
            disabled={!isPasswordValid || !passwordsMatch || loading}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {loading ? "Redefinindo..." : "Redefinir Senha"}
            </Text>
          </TouchableOpacity>

          {/* Espaço extra para garantir que o botão seja visível */}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ChecklistItem({ text, isValid }) {
  return (
    <View style={styles.checklistItem}>
      <Ionicons
        name={isValid ? "checkmark-circle" : "ellipse-outline"}
        size={16}
        color={isValid ? COLORS.accent : COLORS.textDisabled}
      />
      <Text
        style={[styles.checklistText, isValid && styles.checklistTextValid]}
      >
        {text}
      </Text>
    </View>
  );
}

ChecklistItem.propTypes = {
  text: PropTypes.string.isRequired,
  isValid: PropTypes.bool.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.surface,
  },
  brandName: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  titleContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: COLORS.textPrimary,
  },
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  passwordInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  inputSuccess: {
    borderColor: COLORS.accent,
  },
  eyeButton: {
    padding: 16,
  },
  checklistContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  checklistTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 12,
  },
  checklistItems: {
    gap: 8,
  },
  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  checklistText: {
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.textSecondary,
    flex: 1,
  },
  checklistTextValid: {
    color: COLORS.accent,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 14,
    marginTop: 8,
    fontWeight: "500",
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonDisabled: {
    backgroundColor: COLORS.textDisabled,
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: COLORS.textOnPrimary,
    fontSize: 18,
    fontWeight: "600",
  },
  bottomSpacer: {
    height: 50,
  },
});
