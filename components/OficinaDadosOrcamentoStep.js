import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import OficinaExtrairOrcamentoPdf from "./OficinaExtrairOrcamentoPdf";
import OficinaFormularioOrcamentoManual from "./OficinaFormularioOrcamentoManual";
import { COLORS } from "../constants/colors";

OficinaDadosOrcamentoStep.propTypes = {
  metodo: PropTypes.string.isRequired,
  onDataExtract: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  hasData: PropTypes.bool.isRequired,
  defaultOrcamento: PropTypes.object,
};

export default function OficinaDadosOrcamentoStep({
  metodo,
  onDataExtract,
  onNext,
  onBack,
  hasData,
  defaultOrcamento,
}) {
  return (
    <View style={styles.container}>
      {/* Header da Seção */}
      <View style={styles.header}>
        <Text style={styles.title}>
          {metodo === "pdf" ? "Extrair Dados do PDF" : "Preenchimento Manual"}
        </Text>
        <Text style={styles.subtitle}>
          {metodo === "pdf"
            ? "Faça upload do arquivo PDF para extrair automaticamente os dados"
            : "Preencha manualmente as informações do orçamento"}
        </Text>
      </View>

      {/* Conteúdo Principal */}
      <View style={styles.content}>
        {metodo === "pdf" ? (
          <OficinaExtrairOrcamentoPdf
            onExtract={onDataExtract}
            defaultOrcamento={defaultOrcamento}
          />
        ) : (
          <OficinaFormularioOrcamentoManual
            onSubmit={onDataExtract}
            defaultOrcamento={defaultOrcamento}
          />
        )}
      </View>

      {/* Botões de Navegação */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.primaryButton, !hasData && styles.buttonDisabled]}
          onPress={onNext}
          disabled={!hasData}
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  content: {
    flex: 1,
    marginBottom: 24,
  },
  buttonsContainer: {
    gap: 12,
    paddingHorizontal: 4,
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
