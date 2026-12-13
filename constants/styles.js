import { StyleSheet } from "react-native";
import { COLORS } from "./colors";

// Estilos globais reutilizáveis
export const GLOBAL_STYLES = {
  // Containers
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Inputs
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: COLORS.surface,
    color: COLORS.textPrimary,
  },

  inputFocused: {
    borderColor: COLORS.borderFocus,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  // Botões
  button: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPrimary: {
    backgroundColor: COLORS.primary,
  },

  buttonSecondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: COLORS.primary,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },

  buttonTextPrimary: {
    color: COLORS.textOnPrimary,
  },

  buttonTextSecondary: {
    color: COLORS.primary,
  },

  // Textos
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
  },

  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
};

export const createStyles = StyleSheet.create(GLOBAL_STYLES);
