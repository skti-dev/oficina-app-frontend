import React, { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Alert,
  StyleSheet,
  ScrollView,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { extrairPdf } from "../services/oficinaService";
import { formatMoney } from "../utils/format";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

OficinaExtrairOrcamento.propTypes = {
  onExtract: PropTypes.func.isRequired,
  defaultOrcamento: PropTypes.object,
};

export default function OficinaExtrairOrcamento({
  onExtract,
  defaultOrcamento,
}) {
  const [orcamento, setOrcamento] = useState(defaultOrcamento || null);
  const [loading, setLoading] = useState(false);
  const [previsaoEntrega, setPrevisaoEntrega] = useState(
    defaultOrcamento?.previsao_entrega
      ? new Date(defaultOrcamento.previsao_entrega)
      : new Date()
  );

  const selecionarArquivo = async () => {
    if (loading) return;

    const res = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
    });

    if (!res.assets || res.assets.length === 0) return;

    const file = res.assets[0];

    try {
      setLoading(true);
      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      const resposta = await extrairPdf({ file });

      if (resposta?.orcamento) {
        setOrcamento(resposta.orcamento);
        onExtract(resposta.orcamento);
        return;
      }

      Alert.alert("Erro ao extrair dados do PDF");
    } catch (err) {
      console.error("Erro na extração:", err);
      Alert.alert("Falha na comunicação com o servidor");
    } finally {
      setLoading(false);
    }
  };

  const renderTabelaServicos = () => {
    const dados = Object.entries(orcamento.servicos || {}).map(
      ([peca, info]) => ({
        peca,
        valor: info.valor,
        observacoes: info.observacoes || "-",
      })
    );

    return (
      <View style={styles.tableContainer}>
        <Text style={styles.tableTitle}>Serviços e Peças</Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderCell, styles.nameColumn]}>
            Peça/Serviço
          </Text>
          <Text style={[styles.tableHeaderCell, styles.valueColumn]}>
            Valor
          </Text>
          <Text style={[styles.tableHeaderCell, styles.obsColumn]}>
            Observações
          </Text>
        </View>

        {dados.map((item, index) => (
          <View key={item.peca} style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.nameColumn]}>
              {item.peca}
            </Text>
            <Text
              style={[styles.tableCell, styles.valueColumn, styles.valueText]}
            >
              {formatMoney(item.valor.toFixed(2))}
            </Text>
            <Text style={[styles.tableCell, styles.obsColumn]}>
              {item.observacoes}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  const renderObservacoesAdicionais = () => {
    const orfas = orcamento.observacoes_adicionais || {};
    const lista = Object.entries(orfas);

    if (lista.length === 0) return null;

    return (
      <View style={styles.observationsContainer}>
        <Text style={styles.observationsTitle}>Observações Adicionais</Text>
        {lista.map(([peca, obs]) => (
          <View key={peca} style={styles.observationCard}>
            <Text style={styles.observationLabel}>{peca}</Text>
            <Text style={styles.observationText}>{obs}</Text>
          </View>
        ))}
      </View>
    );
  };

  const onChangeDatePicker = (event, selectedDate) => {
    const currentDate = selectedDate || previsaoEntrega;
    setPrevisaoEntrega(currentDate);
    const getObjectData = (prev) => ({
      ...prev,
      previsao_entrega: currentDate,
    });
    setOrcamento((prev) => getObjectData(prev));
    onExtract(getObjectData(orcamento));
  };

  useEffect(() => {
    if (orcamento?.previsao_entrega) {
      setPrevisaoEntrega(new Date(orcamento.previsao_entrega));
    }
  }, [orcamento]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {!orcamento && (
          <View style={styles.uploadSection}>
            <Text style={styles.uploadTitle}>Selecionar Arquivo PDF</Text>
            <Text style={styles.uploadSubtitle}>
              Escolha um arquivo PDF para extrair automaticamente os dados do
              orçamento
            </Text>
            <TouchableOpacity
              style={[styles.uploadButton, loading && styles.buttonDisabled]}
              onPress={selecionarArquivo}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={styles.uploadIcon}>📄</Text>
              <Text style={styles.uploadButtonText}>
                {loading ? "Processando..." : "Selecionar PDF"}
              </Text>
            </TouchableOpacity>
            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>
                  Extraindo dados do arquivo...
                </Text>
              </View>
            )}
          </View>
        )}

        {!loading && orcamento && (
          <View style={styles.resultContainer}>
            {/* Header do Resultado */}
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>Orçamento Extraído</Text>
              <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleText}>
                  {orcamento.marca} {orcamento.modelo}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.changeFileButton}
                onPress={selecionarArquivo}
                activeOpacity={0.8}
              >
                <Text style={styles.changeFileText}>📄 Alterar arquivo</Text>
              </TouchableOpacity>
            </View>

            {/* Tabela de Serviços */}
            {renderTabelaServicos()}

            {/* Total */}
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Total do Orçamento</Text>
              <Text style={styles.totalValue}>
                {formatMoney(orcamento.total?.valor)}
              </Text>
            </View>

            {/* Previsão de Entrega */}
            <View style={styles.deliverySection}>
              <Text style={styles.sectionTitle}>Previsão de Entrega</Text>
              <View style={styles.datePickerContainer}>
                <DateTimePicker
                  testID="previsaoEntregaPicker"
                  value={
                    previsaoEntrega ? new Date(previsaoEntrega) : new Date()
                  }
                  mode="date"
                  display="default"
                  onChange={onChangeDatePicker}
                />
              </View>
            </View>

            {/* Observações Adicionais */}
            {renderObservacoesAdicionais()}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
  },
  uploadSection: {
    alignItems: "center",
    paddingVertical: 40,
  },
  uploadTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 8,
    textAlign: "center",
  },
  uploadSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  uploadButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    minWidth: 200,
  },
  uploadIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  uploadButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 18,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  loadingContainer: {
    alignItems: "center",
    marginTop: 32,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  resultContainer: {
    flex: 1,
  },
  resultHeader: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 12,
    textAlign: "center",
  },
  vehicleInfo: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  vehicleText: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
    textAlign: "center",
  },
  changeFileButton: {
    alignSelf: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  changeFileText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  tableContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tableTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: "center",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  tableHeaderCell: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tableCell: {
    fontSize: 14,
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  nameColumn: {
    flex: 2,
    textAlign: "left",
  },
  valueColumn: {
    flex: 1,
  },
  obsColumn: {
    flex: 1.5,
    textAlign: "right",
  },
  valueText: {
    fontWeight: "600",
    color: COLORS.accent,
  },
  totalContainer: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 24,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
    marginBottom: 8,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.textOnPrimary,
  },
  deliverySection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 16,
  },
  datePickerContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  observationsContainer: {
    marginBottom: 24,
  },
  observationsTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 16,
  },
  observationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  observationLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 4,
  },
  observationText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
