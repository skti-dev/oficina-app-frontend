import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import PropTypes from "prop-types";
import useOrcamentoSteps from "../hooks/useOrcamentoSteps";
import StepIndicator from "../components/StepIndicator";
import OficinaMetodoOrcamentoStep from "../components/OficinaMetodoOrcamentoStep";
import OficinaDadosOrcamentoStep from "../components/OficinaDadosOrcamentoStep";
import OficinaEmailClienteOrcamentoStep from "../components/OficinaEmailClienteOrcamentoStep";
import OficinaSucessoOrcamentoStep from "../components/OficinaSucessoOrcamentoStep";
import { COLORS } from "../constants/colors";

const TOTAL_STEPS = 4;

export default function OficinaCriarOrcamentoScreen({ navigation }) {
  const {
    step,
    metodo,
    dadosOrcamento,
    usarEmail,
    emailCliente,
    nomeCliente,
    hasDadosOrcamento,
    setDadosOrcamento,
    setUsarEmail,
    setEmailCliente,
    proximoPasso,
    passoAnterior,
    handleMethodSelection,
    setNomeCliente,
  } = useOrcamentoSteps();

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <OficinaMetodoOrcamentoStep onSelectMethod={handleMethodSelection} />
        );

      case 2:
        return (
          <OficinaDadosOrcamentoStep
            metodo={metodo}
            onDataExtract={setDadosOrcamento}
            onNext={proximoPasso}
            onBack={passoAnterior}
            hasData={hasDadosOrcamento}
            defaultOrcamento={dadosOrcamento}
          />
        );

      case 3:
        return (
          <OficinaEmailClienteOrcamentoStep
            usarEmail={usarEmail}
            onUsarEmailChange={setUsarEmail}
            emailCliente={emailCliente}
            onEmailChange={setEmailCliente}
            nomeCliente={nomeCliente}
            onNomeChange={setNomeCliente}
            onNext={proximoPasso}
            onBack={passoAnterior}
          />
        );

      case 4:
        return (
          <OficinaSucessoOrcamentoStep
            onNavigateListaPedidos={() =>
              navigation.replace("OficinaListarPedidos")
            }
            onNavigateHome={() => navigation.replace("OficinaHome")}
            usarEmail={usarEmail}
            nomeCliente={nomeCliente}
            emailCliente={emailCliente}
            dadosOrcamento={dadosOrcamento}
          />
        );

      default:
        return <Text>Erro no fluxo</Text>;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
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
        </View>

        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Criar Orçamento</Text>
          <Text style={styles.subtitle}>
            Siga os passos para criar um novo orçamento
          </Text>
        </View>

        {/* Step Indicator */}
        <View style={styles.stepIndicatorContainer}>
          <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
        </View>

        {/* Step Content */}
        <View style={styles.stepContent}>{renderStep()}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

OficinaCriarOrcamentoScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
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
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "400",
    lineHeight: 24,
  },
  stepIndicatorContainer: {
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  stepContent: {
    flex: 1,
    minHeight: 400,
  },
});
