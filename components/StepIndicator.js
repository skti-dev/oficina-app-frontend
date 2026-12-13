import React from "react";
import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

StepIndicator.propTypes = {
  currentStep: PropTypes.number.isRequired,
  totalSteps: PropTypes.number.isRequired,
};

export default function StepIndicator({ currentStep, totalSteps }) {
  return (
    <View style={styles.container}>
      <View style={styles.stepIndicatorRow}>
        {Array.from({ length: totalSteps }, (_, index) => (
          <View key={index} style={styles.stepContainer}>
            <View
              style={[
                styles.stepCircle,
                index + 1 <= currentStep
                  ? styles.stepCircleActive
                  : styles.stepCircleInactive,
              ]}
            >
              <Text
                style={[
                  styles.stepNumber,
                  index + 1 <= currentStep
                    ? styles.stepNumberActive
                    : styles.stepNumberInactive,
                ]}
              >
                {index + 1}
              </Text>
            </View>
            {index < totalSteps - 1 && (
              <View
                style={[
                  styles.stepLine,
                  index + 1 < currentStep
                    ? styles.stepLineActive
                    : styles.stepLineInactive,
                ]}
              />
            )}
          </View>
        ))}
      </View>
      <Text style={styles.text}>
        Etapa {currentStep} de {totalSteps}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  stepIndicatorRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  stepContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
  },
  stepCircleActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stepCircleInactive: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: "600",
  },
  stepNumberActive: {
    color: COLORS.textOnPrimary,
  },
  stepNumberInactive: {
    color: COLORS.textSecondary,
  },
  stepLine: {
    width: 40,
    height: 2,
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: COLORS.primary,
  },
  stepLineInactive: {
    backgroundColor: COLORS.border,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
    textAlign: "center",
    letterSpacing: -0.3,
  },
});
