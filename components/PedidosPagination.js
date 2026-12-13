import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";

PedidosPagination.propTypes = {
  cursors: PropTypes.array.isRequired,
  currentPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default function PedidosPagination({
  cursors,
  currentPage,
  onPageChange,
}) {
  if (cursors.length <= 1) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Páginas:</Text>
      <View style={styles.buttonsContainer}>
        {cursors.map((_, index) => {
          const pageNumber = index + 1;
          const isActive = currentPage === pageNumber;

          return (
            <TouchableOpacity
              key={index}
              style={[styles.pageButton, isActive && styles.activeButton]}
              onPress={() => onPageChange(pageNumber)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.pageButtonText,
                  isActive && styles.activeButtonText,
                ]}
              >
                {pageNumber}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 24,
    paddingVertical: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  pageButton: {
    minWidth: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  activeButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pageButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  activeButtonText: {
    color: COLORS.textOnPrimary,
  },
});
