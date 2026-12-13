import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import PropTypes from "prop-types";
import { formatMoney, formatTimestamp } from "../utils/format";
import { COLORS } from "../constants/colors";

OficinaPedidoDetails.propTypes = {
  pedido: PropTypes.object.isRequired,
  onOpenStatusModal: PropTypes.func.isRequired,
};

export default function OficinaPedidoDetails({ pedido, onOpenStatusModal }) {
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

  const renderServicos = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Serviços</Text>
      <View style={styles.sectionContent}>
        {pedido.orcamento?.servicos &&
          Object.entries(pedido.orcamento.servicos).map(([peca, dados]) => (
            <View key={peca} style={styles.servicoItem}>
              <View style={styles.servicoHeader}>
                <Text style={styles.servicoNome}>{peca}</Text>
                <Text style={styles.servicoValor}>
                  {formatMoney(dados?.valor) ?? "--"}
                </Text>
              </View>
              {dados?.observacoes && (
                <Text style={styles.servicoObservacao}>
                  Observação: {dados.observacoes}
                </Text>
              )}
            </View>
          ))}

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValor}>
            {formatMoney(pedido.orcamento?.total?.valor)}
          </Text>
        </View>
      </View>
    </View>
  );

  const renderObservacoesAdicionais = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Informações Adicionais</Text>
      <View style={styles.sectionContent}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Previsão de entrega:</Text>
          <Text style={styles.infoValue}>
            {formatTimestamp(pedido.orcamento?.previsao_entrega, true)}
          </Text>
        </View>

        {pedido.orcamento?.observacoes_adicionais && (
          <View style={styles.observacoesContainer}>
            <Text style={styles.subsectionTitle}>Observações Adicionais:</Text>
            {Object.entries(pedido.orcamento.observacoes_adicionais).map(
              ([titulo, observacao]) => (
                <Text key={titulo} style={styles.observacaoItem}>
                  • {titulo}: {observacao}
                </Text>
              )
            )}
          </View>
        )}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerContainer}>
        <Text style={styles.clienteName}>{pedido.nome_cliente}</Text>
        <View style={[styles.statusBadge, getStatusStyle(pedido.status)]}>
          <Text style={styles.statusText}>{pedido.status}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações do Veículo</Text>
        <View style={styles.sectionContent}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Marca:</Text>
            <Text style={styles.infoValue}>{pedido.orcamento?.marca}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Modelo:</Text>
            <Text style={styles.infoValue}>{pedido.orcamento?.modelo}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Histórico</Text>
        <View style={styles.sectionContent}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Criado em:</Text>
            <Text style={styles.infoValue}>
              {formatTimestamp(pedido.criado_em)}
            </Text>
          </View>
          {pedido.modificado_em && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Modificado em:</Text>
              <Text style={styles.infoValue}>
                {formatTimestamp(pedido.modificado_em)}
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ações</Text>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onOpenStatusModal}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Alterar Status</Text>
        </TouchableOpacity>
      </View>

      {renderServicos()}
      {renderObservacoesAdicionais()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  clienteName: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
    flex: 1,
  },
  section: {
    marginBottom: 24,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 12,
  },
  sectionContent: {
    gap: 8,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textSecondary,
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: COLORS.textPrimary,
    flex: 2,
    textAlign: "right",
  },
  servicoItem: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  servicoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  servicoNome: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    flex: 1,
  },
  servicoValor: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.accent,
  },
  servicoObservacao: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontStyle: "italic",
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    padding: 12,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textOnPrimary,
  },
  totalValor: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textOnPrimary,
  },
  subsectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginTop: 8,
    marginBottom: 4,
  },
  observacoesContainer: {
    marginTop: 8,
  },
  observacaoItem: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  actionButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    paddingHorizontal: 20,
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
  actionButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  statusText: {
    fontSize: 12,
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
});
