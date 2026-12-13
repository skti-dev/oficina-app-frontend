import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

ServicoCard.propTypes = {
  servico: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleAtivo: PropTypes.func.isRequired,
};

export default function ServicoCard({
  servico,
  onEdit,
  onDelete,
  onToggleAtivo,
}) {
  const getCategoryColor = (categoria) => {
    const colors = {
      Manutenção: "#10B981",
      Pneus: "#F59E0B",
      Freios: "#EF4444",
      Funilaria: "#8B5CF6",
      Pintura: "#06B6D4",
      Elétrica: "#F97316",
      Motor: "#3B82F6",
      Suspensão: "#EC4899",
      "Ar Condicionado": "#14B8A6",
      Outros: "#6B7280",
    };
    return colors[categoria] || COLORS.primary;
  };

  const formatPreco = () => {
    if (servico.precoFixo || servico.precoMinimo === servico.precoMaximo) {
      return `R$ ${servico.precoMinimo.toFixed(2)}`;
    }
    return `R$ ${servico.precoMinimo.toFixed(
      2
    )} - ${servico.precoMaximo.toFixed(2)}`;
  };

  return (
    <View style={[styles.card, !servico.ativo && styles.cardInactive]}>
      <View style={styles.cardHeader}>
        <View style={styles.titleContainer}>
          <Text
            style={[styles.serviceName, !servico.ativo && styles.inactiveText]}
          >
            {servico.nome}
          </Text>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: getCategoryColor(servico.categoria) },
            ]}
          >
            <Text style={styles.categoryText}>{servico.categoria}</Text>
          </View>
        </View>
        <View style={styles.statusContainer}>
          <TouchableOpacity
            style={[
              styles.statusButton,
              servico.ativo ? styles.statusActive : styles.statusInactive,
            ]}
            onPress={onToggleAtivo}
            activeOpacity={0.8}
          >
            <Ionicons
              name={servico.ativo ? "checkmark-circle" : "pause-circle"}
              size={16}
              color={servico.ativo ? COLORS.accent : COLORS.warning}
            />
            <Text
              style={[
                styles.statusText,
                servico.ativo
                  ? styles.statusActiveText
                  : styles.statusInactiveText,
              ]}
            >
              {servico.ativo ? "Ativo" : "Inativo"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.description, !servico.ativo && styles.inactiveText]}>
        {servico.descricao}
      </Text>

      <View style={styles.cardDetails}>
        <View style={styles.detailItem}>
          <Ionicons name="cash" size={16} color={COLORS.accent} />
          <Text style={styles.detailText}>{formatPreco()}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time" size={16} color={COLORS.primary} />
          <Text style={styles.detailText}>{servico.tempoEstimado}</Text>
        </View>
      </View>

      {servico.observacoes && (
        <View style={styles.observacoesContainer}>
          <Text style={styles.observacoesText}>{servico.observacoes}</Text>
        </View>
      )}

      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onEdit}
          activeOpacity={0.8}
        >
          <Ionicons name="pencil" size={16} color={COLORS.primary} />
          <Text style={styles.actionButtonText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={onDelete}
          activeOpacity={0.8}
        >
          <Ionicons name="trash" size={16} color={COLORS.error} />
          <Text style={[styles.actionButtonText, styles.deleteButtonText]}>
            Excluir
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardInactive: {
    opacity: 0.7,
    borderColor: COLORS.textDisabled,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  inactiveText: {
    color: COLORS.textDisabled,
  },
  observacoesContainer: {
    marginTop: 8,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: `${COLORS.primary}08`,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  observacoesText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontStyle: "italic",
    lineHeight: 16,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
  },
  statusContainer: {
    alignItems: "flex-end",
  },
  statusButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  statusActive: {
    backgroundColor: `${COLORS.accent}15`,
  },
  statusInactive: {
    backgroundColor: `${COLORS.warning}15`,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  statusActiveText: {
    color: COLORS.accent,
  },
  statusInactiveText: {
    color: COLORS.warning,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  cardDetails: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  cardActions: {
    flexDirection: "row",
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.primary,
    gap: 6,
  },
  deleteButton: {
    borderColor: COLORS.error,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  deleteButtonText: {
    color: COLORS.error,
  },
});
