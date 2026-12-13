import React, { useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import PropTypes from "prop-types";
import { validateEmail, validateName } from "../utils/validations";
import { COLORS } from "../constants/colors";

OficinaEmailClienteOrcamentoStep.propTypes = {
  usarEmail: PropTypes.bool.isRequired,
  onUsarEmailChange: PropTypes.func.isRequired,
  emailCliente: PropTypes.string.isRequired,
  onEmailChange: PropTypes.func.isRequired,
  nomeCliente: PropTypes.string.isRequired,
  onNomeChange: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
};

export default function OficinaEmailClienteOrcamentoStep({
  usarEmail,
  nomeCliente,
  onNomeChange,
  onUsarEmailChange,
  emailCliente,
  onEmailChange,
  onNext,
  onBack,
}) {
  const isNextDisabled = useMemo(() => {
    if (!nomeCliente || nomeCliente.trim() === "") return true;
    if (!usarEmail) return false;
    return !validateEmail(emailCliente);
  }, [usarEmail, emailCliente, nomeCliente]);

  const onEmailBlur = () => {
    if (!usarEmail) return;
    if (!validateEmail(emailCliente)) {
      Alert.alert("Email inválido", "Por favor, insira um email válido.");
    }
  };

  const onNameBlur = () => {
    if (!validateName(nomeCliente)) {
      Alert.alert("Nome inválido", "Por favor, insira um nome válido.");
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Nome do Cliente */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações do Cliente</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Nome do cliente *</Text>
            <TextInput
              placeholder="Digite o nome completo do cliente"
              placeholderTextColor={COLORS.textDisabled}
              value={nomeCliente}
              onChangeText={onNomeChange}
              onBlur={onNameBlur}
              style={styles.input}
              autoCapitalize="words"
              returnKeyType="done"
              onSubmitEditing={onNext}
            />
          </View>
        </View>

        {/* Configuração de Acompanhamento */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acompanhamento do Pedido</Text>
          <Text style={styles.question}>
            O cliente irá acompanhar o pedido pelo aplicativo?
          </Text>

          <View style={styles.switchContainer}>
            <View style={styles.switchOption}>
              <Switch
                value={usarEmail}
                onValueChange={onUsarEmailChange}
                trackColor={{
                  false: COLORS.border,
                  true: COLORS.primary,
                }}
                thumbColor={
                  usarEmail ? COLORS.textOnPrimary : COLORS.textDisabled
                }
                ios_backgroundColor={COLORS.border}
              />
              <Text style={styles.switchLabel}>
                {usarEmail ? "Sim, enviar convite" : "Não, apenas interno"}
              </Text>
            </View>
          </View>

          {usarEmail && (
            <View style={styles.emailSection}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Email do cliente *</Text>
                <TextInput
                  placeholder="exemplo@email.com"
                  placeholderTextColor={COLORS.textDisabled}
                  value={emailCliente}
                  onChangeText={onEmailChange}
                  onBlur={onEmailBlur}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  returnKeyType="done"
                />
              </View>
            </View>
          )}
        </View>

        {/* Informações Importantes */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>ℹ️ Informações Importantes</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>•</Text>
              <Text style={styles.infoText}>
                O cliente terá acesso ao nome informado no pedido
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>•</Text>
              <Text style={styles.infoText}>
                Com email informado, o cliente receberá notificações de criação
                de conta e acompanhamento do pedido
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>•</Text>
              <Text style={styles.infoText}>
                Sem email, o pedido será apenas para controle interno da oficina
              </Text>
            </View>
          </View>
        </View>

        {/* Botões de Navegação */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              isNextDisabled && styles.buttonDisabled,
            ]}
            onPress={onNext}
            disabled={isNextDisabled}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Continuar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onBack}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 16,
  },
  question: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textPrimary,
    marginBottom: 16,
    lineHeight: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.textPrimary,
    minHeight: 48,
  },
  switchContainer: {
    marginBottom: 20,
  },
  switchOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  switchLabel: {
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textPrimary,
    flex: 1,
  },
  emailSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  infoSection: {
    marginBottom: 32,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  infoBullet: {
    fontSize: 16,
    color: COLORS.primary,
    marginRight: 8,
    marginTop: 2,
    fontWeight: "600",
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    flex: 1,
  },
  buttonsContainer: {
    gap: 12,
    marginTop: 16,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 18,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: COLORS.textSecondary,
    fontSize: 18,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
