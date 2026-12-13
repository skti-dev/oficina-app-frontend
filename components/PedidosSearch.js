import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

PedidosSearch.propTypes = {
  inputSearch: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
};

export default function PedidosSearch({
  inputSearch,
  onInputChange,
  onSearch,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.iconContainer}>
          <Ionicons name="search" size={20} color={COLORS.textSecondary} />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Buscar por ID, descrição ou status..."
          placeholderTextColor={COLORS.textSecondary}
          value={inputSearch}
          onChangeText={onInputChange}
          onSubmitEditing={onSearch}
          returnKeyType="search"
        />

        {inputSearch.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => onInputChange("")}
            activeOpacity={0.7}
          >
            <Ionicons
              name="close-circle"
              size={20}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.searchButton}
          onPress={onSearch}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={18} color={COLORS.textOnPrimary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },
  iconContainer: {
    paddingLeft: 16,
    paddingRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 52,
    paddingVertical: 16,
    paddingRight: 8,
    fontSize: 16,
    color: COLORS.textPrimary,
    backgroundColor: "transparent",
    fontWeight: "400",
  },
  clearButton: {
    paddingHorizontal: 8,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 52,
    height: 52,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
});
