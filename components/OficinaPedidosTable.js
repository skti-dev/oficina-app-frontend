import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { formatTimestamp } from "../utils/format";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";

OficinaPedidosTable.propTypes = {
  pedidos: PropTypes.array.isRequired,
  sortBy: PropTypes.string.isRequired,
  sortOrder: PropTypes.string.isRequired,
  onSort: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
};

export default function OficinaPedidosTable({
  pedidos,
  sortBy,
  sortOrder,
  onSort,
  onViewDetails,
}) {
  const renderSort = (order) => (order === "asc" ? "↑" : "↓");

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "aguardando":
        return styles.statusAguardando;
      case "aprovado":
        return styles.statusAprovado;
      case "rejeitado":
        return styles.statusRejeitado;
      case "finalizado":
        return styles.statusFinalizado;
      default:
        return styles.statusDefault;
    }
  };

  const renderHeader = () => (
    <View style={styles.headerRow}>
      <TouchableOpacity
        style={[styles.headerCell, styles.clienteCell]}
        onPress={() => onSort("nome_cliente")}
        activeOpacity={0.8}
      >
        <Text style={styles.headerText}>
          Cliente {sortBy === "nome_cliente" ? renderSort(sortOrder) : ""}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.headerCell, styles.modeloCell]}
        onPress={() => onSort("orcamento.modelo")}
        activeOpacity={0.8}
      >
        <Text style={styles.headerText}>
          Modelo {sortBy === "orcamento.modelo" ? renderSort(sortOrder) : ""}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.headerCell, styles.statusCell]}
        onPress={() => onSort("status")}
        activeOpacity={0.8}
      >
        <Text style={styles.headerText}>
          Status {sortBy === "status" ? renderSort(sortOrder) : ""}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.headerCell, styles.dataCell]}
        onPress={() => onSort("criado_em")}
        activeOpacity={0.8}
      >
        <Text style={styles.headerText}>
          Criado em {sortBy === "criado_em" ? renderSort(sortOrder) : ""}
        </Text>
      </TouchableOpacity>

      <View style={[styles.headerCell, styles.acaoCell]}>
        <Text style={styles.headerText}>Ações</Text>
      </View>
    </View>
  );

  const renderRow = (item, index) => (
    <View
      key={item.id}
      style={[styles.dataRow, index % 2 === 0 ? styles.evenRow : styles.oddRow]}
    >
      <View style={[styles.dataCell, styles.clienteCell]}>
        <Text style={styles.cellText} numberOfLines={2}>
          {item.nome_cliente}
        </Text>
      </View>

      <View style={[styles.dataCell, styles.modeloCell]}>
        <Text style={styles.cellText} numberOfLines={1}>
          {item.orcamento?.modelo || "--"}
        </Text>
      </View>

      <View style={[styles.dataCell, styles.statusCell]}>
        <View style={[styles.statusBadge, getStatusStyle(item.status)]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={[styles.dataCell, styles.dataCell]}>
        <Text style={styles.cellText} numberOfLines={2}>
          {formatTimestamp(item.criado_em)}
        </Text>
      </View>

      <View style={[styles.dataCell, styles.acaoCell]}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onViewDetails(item)}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Ver</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          {renderHeader()}
          <ScrollView style={styles.tableBody} nestedScrollEnabled>
            {pedidos.map((item, index) => renderRow(item, index))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  table: {
    minWidth: 600,
  },
  headerRow: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  headerCell: {
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  headerText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textOnPrimary,
    textAlign: "center",
  },
  clienteCell: {
    width: 120,
  },
  modeloCell: {
    width: 100,
  },
  statusCell: {
    width: 90,
  },
  dataCell: {
    width: 80,
  },
  acaoCell: {
    width: 60,
  },
  tableBody: {
    maxHeight: 400,
  },
  dataRow: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  evenRow: {
    backgroundColor: COLORS.background,
  },
  oddRow: {
    backgroundColor: COLORS.surface,
  },
  cellText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
  },
  statusAguardando: {
    backgroundColor: COLORS.warning,
  },
  statusAprovado: {
    backgroundColor: COLORS.accent,
  },
  statusRejeitado: {
    backgroundColor: COLORS.error,
  },
  statusFinalizado: {
    backgroundColor: COLORS.primary,
  },
  statusDefault: {
    backgroundColor: COLORS.textDisabled,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  actionButtonText: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
  },
});
