import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import PropTypes from "prop-types";
import { formatMoney } from "../utils/format";
import { COLORS } from "../constants/colors";

OficinaFormularioOrcamentoManual.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  defaultOrcamento: PropTypes.object,
};

export default function OficinaFormularioOrcamentoManual({
  defaultOrcamento,
  onSubmit,
}) {
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [pecas, setPecas] = useState([]);
  const [peca, setPeca] = useState("");
  const [valor, setValor] = useState("");
  const [total, setTotal] = useState(0);
  const [previsaoEntrega, setPrevisaoEntrega] = useState("");
  const [obs, setObs] = useState("");
  const [observacoesAdicionais, setObservacoesAdicionais] = useState("");
  const [adicionais, setAdicionais] = useState({});

  useEffect(() => {
    if (defaultOrcamento) {
      setMarca(defaultOrcamento.marca || "");
      setModelo(defaultOrcamento.modelo || "");

      if (defaultOrcamento.servicos) {
        const listaPecas = Object.entries(defaultOrcamento.servicos).map(
          ([nome, dados]) => ({
            peca: nome,
            valor: dados.valor || 0,
            observacoes: dados.observacoes || "-",
          })
        );
        setPecas(listaPecas);
      }

      if (defaultOrcamento.previsao_entrega) {
        setPrevisaoEntrega(new Date(defaultOrcamento.previsao_entrega));
      }

      if (defaultOrcamento.total) {
        setTotal(defaultOrcamento.total);
      }

      if (defaultOrcamento.observacoes_adicionais) {
        setAdicionais(defaultOrcamento.observacoes_adicionais);
      }
    }
  }, [defaultOrcamento]);

  const adicionarPeca = () => {
    if (!peca || !valor) {
      Alert.alert("Informe o nome da peça e o valor.");
      return;
    }

    const novaPeca = {
      peca,
      valor: parseFloat(valor),
      observacoes: obs || "-",
    };

    setPecas([...pecas, novaPeca]);
    setPeca("");
    setValor("");
    setObs("");
  };

  const adicionarObservacaoAdicional = () => {
    if (!observacoesAdicionais.includes(":")) {
      Alert.alert("Use o formato 'título: observação'");
      return;
    }

    const [nome, texto] = observacoesAdicionais.split(":").map((s) => s.trim());
    setAdicionais({ ...adicionais, [nome]: texto });
    setObservacoesAdicionais("");
  };

  const finalizarOrcamento = () => {
    if (!marca || !modelo || pecas.length === 0) {
      Alert.alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const servicos = {};
    pecas.forEach((item) => {
      servicos[item.peca] = {
        valor: item.valor,
        observacoes: item.observacoes,
      };
    });

    const orcamento = {
      marca,
      modelo,
      servicos,
      previsao_entrega: previsaoEntrega || "",
      total,
      observacoes_adicionais: adicionais,
    };

    onSubmit(orcamento);
  };

  const removerPeca = (index) => {
    const novaLista = [...pecas];
    novaLista.splice(index, 1);
    setPecas(novaLista);
  };

  const removerObservacao = (nome) => {
    const novaLista = { ...adicionais };
    delete novaLista[nome];
    setAdicionais(novaLista);
  };

  const onChangeDatePicker = (event, selectedDate) => {
    const currentDate = selectedDate || previsaoEntrega;
    setPrevisaoEntrega(currentDate);
  };

  useEffect(() => {
    const totalCalculado = pecas.reduce((acc, item) => acc + item.valor, 0);
    setTotal(totalCalculado);
  }, [pecas]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Informações do Veículo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações do Veículo</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Marca *</Text>
            <TextInput
              placeholder="Digite a marca do veículo"
              placeholderTextColor={COLORS.textDisabled}
              value={marca}
              onChangeText={setMarca}
              style={styles.input}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Modelo *</Text>
            <TextInput
              placeholder="Digite o modelo do veículo"
              placeholderTextColor={COLORS.textDisabled}
              value={modelo}
              onChangeText={setModelo}
              style={styles.input}
            />
          </View>
        </View>

        {/* Adicionar Peça/Serviço */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Adicionar Peça/Serviço</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Nome da peça/serviço *</Text>
            <TextInput
              placeholder="Ex: Pastilha de freio dianteira"
              placeholderTextColor={COLORS.textDisabled}
              value={peca}
              onChangeText={setPeca}
              style={styles.input}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Valor *</Text>
            <TextInput
              placeholder="0,00"
              placeholderTextColor={COLORS.textDisabled}
              value={valor}
              onChangeText={setValor}
              style={styles.input}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Observação</Text>
            <TextInput
              placeholder="Observações sobre a peça/serviço (opcional)"
              placeholderTextColor={COLORS.textDisabled}
              value={obs}
              onChangeText={setObs}
              style={styles.input}
              multiline
              numberOfLines={2}
            />
          </View>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={adicionarPeca}
          >
            <Text style={styles.primaryButtonText}>+ Adicionar</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de Peças */}
        {pecas.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Peças e Serviços</Text>
            {pecas.map((item, index) => (
              <View key={index.toString()} style={styles.itemCard}>
                <View style={styles.itemContent}>
                  <Text style={styles.itemName}>{item.peca}</Text>
                  <Text style={styles.itemPrice}>
                    {formatMoney(item.valor)}
                  </Text>
                  <Text style={styles.itemObs}>{item.observacoes}</Text>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removerPeca(index)}
                >
                  <Text style={styles.removeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Total */}
        <View style={styles.section}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total do Orçamento</Text>
            <Text style={styles.totalValue}>{formatMoney(total)}</Text>
          </View>
        </View>

        {/* Previsão de Entrega */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Previsão de Entrega</Text>
          <View style={styles.datePickerContainer}>
            <DateTimePicker
              testID="previsaoEntregaPicker"
              value={previsaoEntrega ? new Date(previsaoEntrega) : new Date()}
              mode="date"
              display="default"
              onChange={onChangeDatePicker}
              style={styles.datePicker}
            />
          </View>
        </View>

        {/* Observações Adicionais */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Observações Adicionais</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Nova observação</Text>
            <TextInput
              placeholder="Ex: Farol esquerdo: Substituir por peça original"
              placeholderTextColor={COLORS.textDisabled}
              value={observacoesAdicionais}
              onChangeText={setObservacoesAdicionais}
              style={styles.input}
              multiline
              numberOfLines={2}
            />
          </View>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={adicionarObservacaoAdicional}
          >
            <Text style={styles.secondaryButtonText}>
              + Adicionar Observação
            </Text>
          </TouchableOpacity>

          {Object.entries(adicionais).length > 0 && (
            <View style={styles.observationsContainer}>
              {Object.entries(adicionais).map(([key, value]) => (
                <View key={key} style={styles.observationCard}>
                  <View style={styles.observationContent}>
                    <Text style={styles.observationTitle}>{key}</Text>
                    <Text style={styles.observationText}>{value}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removerObservacao(key)}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Botão Finalizar */}
        <View style={styles.footerContainer}>
          <TouchableOpacity
            style={styles.finishButton}
            onPress={finalizarOrcamento}
          >
            <Text style={styles.finishButtonText}>Salvar Orçamento</Text>
          </TouchableOpacity>
        </View>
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.textPrimary,
    minHeight: 48,
    textAlignVertical: "top",
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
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
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: "600",
  },
  itemCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.accent,
    marginBottom: 4,
  },
  itemObs: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontStyle: "italic",
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.error,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  removeButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  totalContainer: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
    marginBottom: 8,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.textOnPrimary,
  },
  datePickerContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  datePicker: {
    alignSelf: "flex-start",
  },
  observationsContainer: {
    marginTop: 16,
  },
  observationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  observationContent: {
    flex: 1,
  },
  observationTitle: {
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
  footerContainer: {
    marginTop: 32,
    marginBottom: 20,
  },
  finishButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  finishButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 18,
    fontWeight: "700",
  },
});
