import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

ServicoModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  servico: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  categorias: PropTypes.array,
};

export default function ServicoModal({
  visible,
  servico,
  onClose,
  onSave,
  categorias = [],
}) {
  const [loading, setLoading] = useState(false);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("");
  const [precoMinimo, setPrecoMinimo] = useState("");
  const [precoMaximo, setPrecoMaximo] = useState("");
  const [precoFixo, setPrecoFixo] = useState(false);
  const [tempoEstimado, setTempoEstimado] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [ativo, setAtivo] = useState(true);
  const [showCategorias, setShowCategorias] = useState(false);

  useEffect(() => {
    if (visible) {
      if (servico) {
        // Editando serviço existente
        setNome(servico.nome);
        setDescricao(servico.descricao);
        setCategoria(servico.categoria);

        // Verificar se é preço fixo ou variável
        if (servico.precoFixo) {
          setPrecoFixo(true);
          setPrecoMinimo(servico.precoMinimo.toString());
          setPrecoMaximo("");
        } else {
          setPrecoFixo(false);
          setPrecoMinimo(servico.precoMinimo.toString());
          setPrecoMaximo(servico.precoMaximo.toString());
        }

        setTempoEstimado(servico.tempoEstimado);
        setObservacoes(servico.observacoes || "");
        setAtivo(servico.ativo);
      } else {
        // Criando novo serviço
        resetForm();
      }
    }
  }, [visible, servico]);

  const resetForm = () => {
    setNome("");
    setDescricao("");
    setCategoria("");
    setPrecoMinimo("");
    setPrecoMaximo("");
    setPrecoFixo(false);
    setTempoEstimado("");
    setObservacoes("");
    setAtivo(true);
  };

  const validateForm = () => {
    if (!nome.trim()) {
      Alert.alert("Erro", "Nome do serviço é obrigatório.");
      return false;
    }
    if (!categoria.trim()) {
      Alert.alert("Erro", "Categoria é obrigatória.");
      return false;
    }
    if (!precoMinimo.trim() || isNaN(parseFloat(precoMinimo))) {
      Alert.alert("Erro", "Preço mínimo deve ser um valor numérico válido.");
      return false;
    }
    if (parseFloat(precoMinimo) <= 0) {
      Alert.alert("Erro", "Preço mínimo deve ser maior que zero.");
      return false;
    }

    if (!precoFixo) {
      if (!precoMaximo.trim() || isNaN(parseFloat(precoMaximo))) {
        Alert.alert("Erro", "Preço máximo deve ser um valor numérico válido.");
        return false;
      }
      if (parseFloat(precoMaximo) <= parseFloat(precoMinimo)) {
        Alert.alert("Erro", "Preço máximo deve ser maior que o preço mínimo.");
        return false;
      }
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      const servicoData = {
        nome: nome.trim(),
        descricao: descricao.trim(),
        categoria: categoria.trim(),
        precoFixo,
        precoMinimo: parseFloat(precoMinimo),
        precoMaximo: precoFixo
          ? parseFloat(precoMinimo)
          : parseFloat(precoMaximo),
        tempoEstimado: tempoEstimado.trim() || "A definir",
        observacoes: observacoes.trim(),
        ativo,
      };

      await onSave(servicoData);
      resetForm();
    } catch (error) {
      console.error("Erro ao salvar serviço:", error);
      Alert.alert("Erro", "Não foi possível salvar o serviço.");
    } finally {
      setLoading(false);
    }
  };
  const handleClose = () => {
    resetForm();
    onClose();
  };

  const formatPrice = (value) => {
    // Remove caracteres não numéricos exceto vírgula e ponto
    const cleanValue = value.replace(/[^\d.,]/g, "");
    return cleanValue;
  };

  const renderCategoriaSelector = () => {
    if (!showCategorias) {
      return (
        <TouchableOpacity
          style={styles.selectorButton}
          onPress={() => setShowCategorias(true)}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.selectorText,
              categoria && styles.selectorTextSelected,
            ]}
          >
            {categoria || "Selecionar categoria"}
          </Text>
          <Ionicons
            name="chevron-down"
            size={20}
            color={COLORS.textSecondary}
          />
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.categoriasList}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoriaItem,
              categoria === cat && styles.categoriaItemSelected,
            ]}
            onPress={() => {
              setCategoria(cat);
              setShowCategorias(false);
            }}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.categoriaText,
                categoria === cat && styles.categoriaTextSelected,
              ]}
            >
              {cat}
            </Text>
            {categoria === cat && (
              <Ionicons name="checkmark" size={16} color={COLORS.primary} />
            )}
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => setShowCategorias(false)}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>
              {servico ? "Editar Serviço" : "Novo Serviço"}
            </Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleClose}
              activeOpacity={0.8}
            >
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Nome */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nome do Serviço *</Text>
              <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setNome}
                placeholder="Ex: Troca de óleo"
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            {/* Descrição */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Descrição</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={descricao}
                onChangeText={setDescricao}
                placeholder="Descrição detalhada do serviço"
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Categoria */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Categoria *</Text>
              {renderCategoriaSelector()}
            </View>

            {/* Preço */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Tipo de Preço *</Text>
              <View style={styles.precoTypeContainer}>
                <TouchableOpacity
                  style={[
                    styles.precoTypeButton,
                    precoFixo && styles.precoTypeButtonActive,
                  ]}
                  onPress={() => setPrecoFixo(true)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.precoTypeText,
                      precoFixo && styles.precoTypeTextActive,
                    ]}
                  >
                    Preço Fixo
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.precoTypeButton,
                    !precoFixo && styles.precoTypeButtonActive,
                  ]}
                  onPress={() => setPrecoFixo(false)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.precoTypeText,
                      !precoFixo && styles.precoTypeTextActive,
                    ]}
                  >
                    Faixa de Preço
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {precoFixo ? (
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Preço (R$) *</Text>
                <TextInput
                  style={styles.input}
                  value={precoMinimo}
                  onChangeText={(value) => setPrecoMinimo(formatPrice(value))}
                  placeholder="0,00"
                  placeholderTextColor={COLORS.textSecondary}
                  keyboardType="numeric"
                />
              </View>
            ) : (
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Faixa de Preço (R$) *</Text>
                <View style={styles.precoRangeContainer}>
                  <View style={styles.precoInputContainer}>
                    <Text style={styles.precoRangeLabel}>Mínimo</Text>
                    <TextInput
                      style={[styles.input, styles.precoRangeInput]}
                      value={precoMinimo}
                      onChangeText={(value) =>
                        setPrecoMinimo(formatPrice(value))
                      }
                      placeholder="0,00"
                      placeholderTextColor={COLORS.textSecondary}
                      keyboardType="numeric"
                    />
                  </View>
                  <Text style={styles.precoRangeSeparator}>até</Text>
                  <View style={styles.precoInputContainer}>
                    <Text style={styles.precoRangeLabel}>Máximo</Text>
                    <TextInput
                      style={[styles.input, styles.precoRangeInput]}
                      value={precoMaximo}
                      onChangeText={(value) =>
                        setPrecoMaximo(formatPrice(value))
                      }
                      placeholder="0,00"
                      placeholderTextColor={COLORS.textSecondary}
                      keyboardType="numeric"
                    />
                  </View>
                </View>
              </View>
            )}

            {/* Tempo Estimado */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Tempo Estimado</Text>
              <TextInput
                style={styles.input}
                value={tempoEstimado}
                onChangeText={setTempoEstimado}
                placeholder="Ex: 2h, 30 min, 1 dia"
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            {/* Observações */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Observações sobre Preços</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={observacoes}
                onChangeText={setObservacoes}
                placeholder="Ex: Varia conforme modelo do carro, tipo de tinta, etc."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={2}
                textAlignVertical="top"
              />
            </View>

            {/* Status */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Status</Text>
              <TouchableOpacity
                style={[
                  styles.statusToggle,
                  ativo && styles.statusToggleActive,
                ]}
                onPress={() => setAtivo(!ativo)}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.statusIndicator,
                    ativo && styles.statusIndicatorActive,
                  ]}
                >
                  {ativo && (
                    <Ionicons
                      name="checkmark"
                      size={16}
                      color={COLORS.textOnPrimary}
                    />
                  )}
                </View>
                <Text
                  style={[styles.statusText, ativo && styles.statusTextActive]}
                >
                  {ativo ? "Ativo" : "Inativo"}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.cancelFooterButton}
              onPress={handleClose}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelFooterButtonText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.saveButton, loading && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.textOnPrimary} size="small" />
              ) : (
                <>
                  <Ionicons
                    name="save"
                    size={16}
                    color={COLORS.textOnPrimary}
                  />
                  <Text style={styles.saveButtonText}>Salvar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "90%",
    minHeight: "50%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.textPrimary,
    minHeight: 48,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  selectorButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    minHeight: 48,
  },
  selectorText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  selectorTextSelected: {
    color: COLORS.textPrimary,
    fontWeight: "500",
  },
  categoriasList: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    maxHeight: 200,
  },
  categoriaItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoriaItemSelected: {
    backgroundColor: `${COLORS.primary}10`,
  },
  categoriaText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  categoriaTextSelected: {
    fontWeight: "600",
    color: COLORS.primary,
  },
  cancelButton: {
    padding: 16,
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  statusToggle: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  statusToggleActive: {
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}10`,
  },
  statusIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.textDisabled,
    justifyContent: "center",
    alignItems: "center",
  },
  statusIndicatorActive: {
    backgroundColor: COLORS.primary,
  },
  statusText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  statusTextActive: {
    color: COLORS.primary,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },
  cancelFooterButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelFooterButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
  },
  // Estilos para preços variáveis
  precoTypeContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 4,
    gap: 4,
  },
  precoTypeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  precoTypeButtonActive: {
    backgroundColor: COLORS.primary,
  },
  precoTypeText: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.textSecondary,
  },
  precoTypeTextActive: {
    color: COLORS.textOnPrimary,
    fontWeight: "600",
  },
  precoRangeContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 12,
  },
  precoInputContainer: {
    flex: 1,
  },
  precoRangeLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  precoRangeInput: {
    marginBottom: 0,
  },
  precoRangeSeparator: {
    fontSize: 14,
    color: COLORS.textSecondary,
    paddingBottom: 24,
    fontWeight: "500",
  },
});
