import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

OficinaMetodoOrcamentoStep.propTypes = {
  onSelectMethod: PropTypes.func.isRequired,
};

export default function OficinaMetodoOrcamentoStep({ onSelectMethod }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Como deseja criar o orçamento?</Text>
        <Text style={styles.subtitle}>
          Escolha o método que melhor se adequa às suas necessidades
        </Text>

        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => onSelectMethod("pdf")}
            activeOpacity={0.8}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>📄</Text>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Enviar PDF</Text>
                <Text style={styles.optionDescription}>
                  Faça upload de um arquivo PDF para extrair automaticamente os
                  dados
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => onSelectMethod("manual")}
            activeOpacity={0.8}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>✏️</Text>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Preencher Manualmente</Text>
                <Text style={styles.optionDescription}>
                  Digite os dados do orçamento manualmente usando o formulário
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 24,
  },
  optionsContainer: {
    gap: 16,
  },
  optionButton: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  optionIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
