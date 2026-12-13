import { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../libs/firebase";
import {
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validations";
import { cadastrarCliente } from "../services/clienteService";
import PasswordRequirements from "../components/PasswordRequirements";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";
import { useUser } from "../contexts/UserContext";

ClienteCadastroScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function ClienteCadastroScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [showPassRequirements, setShowPassRequirements] = useState(false);
  const [loading, setLoading] = useState(false);
  const [nomeFocused, setNomeFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [senhaFocused, setSenhaFocused] = useState(false);

  const { setUser, logout } = useUser();

  const exit = () => {
    logout();
    setUser(null);
    navigation.replace("Login");
  };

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

      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      const cred = await createUserWithEmailAndPassword(auth, email, senha);

      try {
        if (process.env.NODE_ENV === "development") {
          console.log(
            "Ambiente de desenvolvimento detectado. Aguardando 5 segundos..."
          );
          await new Promise((resolve) => setTimeout(resolve, 5000));
        }

        await cadastrarCliente({ nome, email });

        Alert.alert("Cadastro concluído!");
        navigation.replace("ClienteHome");
      } catch (err) {
        console.error("Erro ao cadastrar no backend:", err);

        await cred.user.delete();
        Alert.alert("Erro ao finalizar cadastro. Tente novamente.");
      }
    } catch (err) {
      console.error("Erro ao cadastrar:", err);
      if (err.code === "auth/email-already-in-use") {
        Alert.alert("Este e-mail já está cadastrado.");
      } else {
        Alert.alert("Erro ao cadastrar. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header com botão sair */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.exitButton}
            onPress={exit}
            activeOpacity={0.8}
          >
            <Text style={styles.exitButtonText}>← Sair</Text>
          </TouchableOpacity>
        </View>

        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Text style={styles.brandName}>AutoPrime</Text>
          <Text style={styles.subtitle}>Cadastro de Cliente</Text>
        </View>

        {/* Form Container */}
        <View style={styles.formContainer}>
          <Text style={styles.title}>Criar Conta</Text>

          {/* Campo Nome */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nome Completo</Text>
            <TextInput
              value={nome}
              onChangeText={setNome}
              onFocus={() => setNomeFocused(true)}
              onBlur={() => setNomeFocused(false)}
              style={[styles.input, nomeFocused && styles.inputFocused]}
              autoCapitalize="words"
              placeholder="Digite seu nome completo"
              placeholderTextColor={COLORS.textSecondary}
            />
          </View>

          {/* Campo Email */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              style={[styles.input, emailFocused && styles.inputFocused]}
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              inputMode="email"
              placeholder="Digite seu e-mail"
              placeholderTextColor={COLORS.textSecondary}
            />
          </View>

          {/* Campo Senha */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
              onFocus={() => setSenhaFocused(true)}
              onBlur={() => setSenhaFocused(false)}
              style={[styles.input, senhaFocused && styles.inputFocused]}
              placeholder="Digite sua senha"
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
              {loading ? "Cadastrando..." : "Criar Conta"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 20,
  },
  exitButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderColor: COLORS.error,
    backgroundColor: COLORS.surface,
  },
  exitButtonText: {
    fontSize: 16,
    color: COLORS.error,
    fontWeight: "600",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  brandName: {
    fontSize: 36,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "400",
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
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
    marginBottom: 32,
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
