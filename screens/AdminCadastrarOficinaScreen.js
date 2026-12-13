import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { cadastrarOficina } from "../services/oficinaService";
import PasswordRequirements from "../components/PasswordRequirements";
import {
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validations";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";

AdminCadastrarOficinaScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function AdminCadastrarOficinaScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [showPassRequirements, setShowPassRequirements] = useState(false);
  const [loading, setLoading] = useState(false);
  const [nomeFocused, setNomeFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [senhaFocused, setSenhaFocused] = useState(false);

  const handleCadastro = async () => {
    setLoading(true);
    try {
      if (!email || !senha || !nome) {
        Alert.alert("Por favor, preencha todos os campos.");
        return;
      }

      if (!validateEmail(email)) {
        Alert.alert("E-mail inválido. Por favor, insira um e-mail válido.");
        return;
      }

      if (!validatePassword(senha)) {
        Alert.alert("A senha não atende aos requisitos.");
        setShowPassRequirements(true);
        return;
      }

      if (!validateName(nome)) {
        Alert.alert("Nome inválido. O nome deve ter pelo menos 3 caracteres.");
        return;
      }

      try {
        if (process.env.NODE_ENV === "development") {
          console.log(
            "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
          );
          await new Promise((resolve) => setTimeout(resolve, 3000));
        }
        await cadastrarOficina({ nome, email, senha });

        Alert.alert("Oficina cadastrada com sucesso!");
        setEmail("");
        setSenha("");
        setNome("");
      } catch (err) {
        console.error("Erro ao cadastrar no backend:", err);
        Alert.alert("Erro ao finalizar cadastro. Tente novamente.");
      }
    } catch (err) {
      console.error("Erro ao cadastrar a oficina: ", err);
      if (err.code === "auth/email-already-in-use") {
        Alert.alert("Este e-mail já está cadastrado.");
        return;
      } else {
        Alert.alert("Erro ao cadastrar oficina");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Text style={styles.backButtonText}>← Voltar</Text>
            </TouchableOpacity>
            <Text style={styles.brandName}>AutoPrime</Text>
            <Text style={styles.businessType}>Admin</Text>
          </View>

          {/* Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Cadastrar Oficina</Text>
            <Text style={styles.subtitle}>
              Adicione uma nova oficina à plataforma
            </Text>
          </View>

          {/* Form Container */}
          <View style={styles.formContainer}>
            {/* Campo Nome */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Nome da Oficina</Text>
              <TextInput
                placeholder="Digite o nome da oficina"
                value={nome}
                onChangeText={setNome}
                onFocus={() => setNomeFocused(true)}
                onBlur={() => setNomeFocused(false)}
                style={[styles.input, nomeFocused && styles.inputFocused]}
                autoCapitalize="words"
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            {/* Campo Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>E-mail da Oficina</Text>
              <TextInput
                placeholder="Digite o e-mail da oficina"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                style={[styles.input, emailFocused && styles.inputFocused]}
                autoCapitalize="none"
                keyboardType="email-address"
                textContentType="emailAddress"
                inputMode="email"
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            {/* Campo Senha */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Senha</Text>
              <TextInput
                placeholder="Digite a senha da oficina"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
                onFocus={() => setSenhaFocused(true)}
                onBlur={() => setSenhaFocused(false)}
                style={[styles.input, senhaFocused && styles.inputFocused]}
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            {/* Password Requirements */}
            {showPassRequirements && (
              <View style={styles.requirementsContainer}>
                <PasswordRequirements />
              </View>
            )}

            {/* Botão Cadastrar */}
            <TouchableOpacity
              style={[
                styles.button,
                styles.buttonPrimary,
                loading && styles.buttonDisabled,
              ]}
              onPress={handleCadastro}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={[styles.buttonText, styles.buttonTextPrimary]}>
                {loading ? "Cadastrando..." : "Cadastrar Oficina"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 24,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    flex: 1,
  },
  backButtonText: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: "600",
  },
  brandName: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -0.5,
    textAlign: "center",
    flex: 1,
  },
  businessType: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: "600",
    textAlign: "right",
    flex: 1,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "400",
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    shadowColor: COLORS.shadowDark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: COLORS.background,
    color: COLORS.textPrimary,
    fontWeight: "400",
  },
  inputFocused: {
    borderColor: COLORS.primary,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  requirementsContainer: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonPrimary: {
    backgroundColor: COLORS.primary,
  },
  buttonDisabled: {
    backgroundColor: COLORS.textDisabled,
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  buttonTextPrimary: {
    color: COLORS.textOnPrimary,
  },
});
