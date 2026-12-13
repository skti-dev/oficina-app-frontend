import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
} from "react-native";
import PropTypes from "prop-types";
import { criarPedido } from "../services/oficinaService";
import { formatPrevisaoEntrega } from "../utils/format";
import { COLORS } from "../constants/colors";

OficinaSucessoOrcamentoStep.propTypes = {
  onNavigateHome: PropTypes.func.isRequired,
  onNavigateListaPedidos: PropTypes.func.isRequired,
  dadosOrcamento: PropTypes.object.isRequired,
  nomeCliente: PropTypes.string.isRequired,
  usarEmail: PropTypes.bool.isRequired,
  emailCliente: PropTypes.string,
};

export default function OficinaSucessoOrcamentoStep({
  onNavigateHome,
  onNavigateListaPedidos,
  nomeCliente,
  usarEmail,
  emailCliente,
  dadosOrcamento,
}) {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("aguardando");

  const enviarPedido = async () => {
    setLoading(true);
    setStatus("aguardando");

    try {
      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      const resposta = await criarPedido({
        orcamento: {
          ...dadosOrcamento,
          previsao_entrega: formatPrevisaoEntrega(
            dadosOrcamento.previsao_entrega
          ),
          total: {
            valor: dadosOrcamento.total.valor || dadosOrcamento.total,
          },
        },
        usarEmail,
        emailCliente,
        nomeCliente,
      });

      setStatus(resposta?.status === "success" ? "sucesso" : "erro");
    } catch (err) {
      console.error("Erro ao criar pedido:", err);
      setStatus("erro");
      Alert.alert("Erro", "Falha ao criar o pedido. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    enviarPedido();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <View style={styles.loadingContent}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingTitle}>Processando Orçamento</Text>
            <Text style={styles.loadingText}>
              Estamos criando seu orçamento e enviando para o cliente...
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {status === "sucesso" ? (
        <View style={styles.resultContainer}>
          {/* Ícone de Sucesso */}
          <View style={styles.successIconContainer}>
            <Text style={styles.successIcon}>✅</Text>
          </View>

          {/* Mensagem de Sucesso */}
          <View style={styles.messageContainer}>
            <Text style={styles.successTitle}>Orçamento Criado!</Text>
            <Text style={styles.successMessage}>
              O orçamento foi enviado com sucesso para{" "}
              <Text style={styles.highlightText}>{nomeCliente}</Text>
              {usarEmail && emailCliente && (
                <>
                  {" "}
                  no email{" "}
                  <Text style={styles.highlightText}>{emailCliente}</Text>
                </>
              )}
              .
            </Text>
          </View>

          {/* Resumo do Orçamento */}
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Resumo do Orçamento</Text>
            <View style={styles.summaryCard}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Cliente:</Text>
                <Text style={styles.summaryValue}>{nomeCliente}</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Veículo:</Text>
                <Text style={styles.summaryValue}>
                  {dadosOrcamento.marca} {dadosOrcamento.modelo}
                </Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total:</Text>
                <Text style={styles.summaryValue}>
                  R${" "}
                  {(
                    dadosOrcamento.total?.valor || dadosOrcamento.total
                  )?.toFixed(2)}
                </Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Notificações:</Text>
                <Text style={styles.summaryValue}>
                  {usarEmail ? "Por email" : "Apenas interno"}
                </Text>
              </View>
            </View>
          </View>

          {/* Botões de Ação */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={onNavigateListaPedidos}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Ver Lista de Pedidos</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={onNavigateHome}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryButtonText}>Voltar ao Início</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.resultContainer}>
          {/* Ícone de Erro */}
          <View style={styles.errorIconContainer}>
            <Text style={styles.errorIcon}>❌</Text>
          </View>

          {/* Mensagem de Erro */}
          <View style={styles.messageContainer}>
            <Text style={styles.errorTitle}>Erro ao Criar Orçamento</Text>
            <Text style={styles.errorMessage}>
              Ocorreu um problema ao processar seu orçamento. Verifique sua
              conexão e tente novamente.
            </Text>
          </View>

          {/* Botões de Ação para Erro */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={enviarPedido}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Tentar Novamente</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={onNavigateHome}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryButtonText}>Cancelar e Voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContent: {
    alignItems: "center",
    paddingHorizontal: 32,
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.primary,
    marginTop: 24,
    marginBottom: 8,
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  resultContainer: {
    alignItems: "center",
  },
  successIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.accent,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  successIcon: {
    fontSize: 40,
  },
  errorIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.error,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  errorIcon: {
    fontSize: 40,
  },
  messageContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.accent,
    marginBottom: 12,
    textAlign: "center",
  },
  successMessage: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  errorTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.error,
    marginBottom: 12,
    textAlign: "center",
  },
  errorMessage: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  highlightText: {
    fontWeight: "600",
    color: COLORS.primary,
  },
  summaryContainer: {
    width: "100%",
    marginBottom: 32,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: "center",
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
    textAlign: "right",
    flex: 1,
    marginLeft: 16,
  },
  buttonsContainer: {
    width: "100%",
    gap: 12,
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
});
