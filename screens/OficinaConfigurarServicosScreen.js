import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";
import ServicoCard from "../components/ServicoCard";
import ServicoModal from "../components/ServicoModal";

OficinaConfigurarServicosScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function OficinaConfigurarServicosScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [servicos, setServicos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [categoriaModalVisible, setCategoriaModalVisible] = useState(false);
  const [editingServico, setEditingServico] = useState(null);
  const [editingCategoria, setEditingCategoria] = useState(null);
  const [novaCategoria, setNovaCategoria] = useState("");

  useEffect(() => {
    loadServicos();
  }, []);

  const loadServicos = async () => {
    try {
      setLoading(true);
      // TODO: Implementar chamada à API
      // const data = await getServicos();

      // Dados mockados para desenvolvimento
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockCategorias = [
        "Manutenção",
        "Pneus",
        "Freios",
        "Funilaria",
        "Pintura",
        "Elétrica",
        "Motor",
        "Suspensão",
        "Ar Condicionado",
        "Outros",
      ];

      const mockServicos = [
        {
          id: 1,
          nome: "Troca de Óleo",
          descricao: "Troca completa de óleo e filtro",
          categoria: "Manutenção",
          precoFixo: false,
          precoMinimo: 80.0,
          precoMaximo: 120.0,
          tempoEstimado: "30 min",
          observacoes: "Preço varia conforme tipo de óleo e filtro",
          ativo: true,
        },
        {
          id: 2,
          nome: "Alinhamento e Balanceamento",
          descricao: "Alinhamento de direção e balanceamento das rodas",
          categoria: "Pneus",
          precoFixo: true,
          precoMinimo: 45.0,
          precoMaximo: 45.0,
          tempoEstimado: "1h",
          observacoes: "",
          ativo: true,
        },
        {
          id: 3,
          nome: "Revisão de Freios",
          descricao: "Verificação completa do sistema de freios",
          categoria: "Freios",
          precoFixo: false,
          precoMinimo: 100.0,
          precoMaximo: 300.0,
          tempoEstimado: "2h",
          observacoes:
            "Varia conforme necessidade de troca de pastilhas ou discos",
          ativo: true,
        },
        {
          id: 4,
          nome: "Funilaria Simples",
          descricao: "Reparos em funilaria de pequeno porte",
          categoria: "Funilaria",
          precoFixo: false,
          precoMinimo: 150.0,
          precoMaximo: 500.0,
          tempoEstimado: "4h",
          observacoes: "Preço depende da extensão do dano",
          ativo: true,
        },
        {
          id: 5,
          nome: "Pintura Completa",
          descricao: "Pintura completa do veículo",
          categoria: "Pintura",
          precoFixo: false,
          precoMinimo: 1200.0,
          precoMaximo: 3000.0,
          tempoEstimado: "3 dias",
          observacoes: "Varia conforme tipo de tinta, cor e modelo do veículo",
          ativo: false,
        },
      ];

      setCategorias(mockCategorias);
      setServicos(mockServicos);
    } catch (error) {
      console.error("Erro ao carregar serviços:", error);
      Alert.alert("Erro", "Não foi possível carregar os serviços.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddServico = () => {
    setEditingServico(null);
    setModalVisible(true);
  };

  const handleEditServico = (servico) => {
    setEditingServico(servico);
    setModalVisible(true);
  };

  const handleDeleteServico = (servicoId) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este serviço?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => deleteServico(servicoId),
        },
      ]
    );
  };

  const deleteServico = async (servicoId) => {
    try {
      // TODO: Implementar chamada à API
      // await deleteServicoById(servicoId);

      setServicos((prev) => prev.filter((s) => s.id !== servicoId));
      Alert.alert("Sucesso", "Serviço excluído com sucesso.");
    } catch (error) {
      console.error("Erro ao excluir serviço:", error);
      Alert.alert("Erro", "Não foi possível excluir o serviço.");
    }
  };

  const handleToggleAtivo = async (servicoId) => {
    try {
      // TODO: Implementar chamada à API
      // await toggleServicoAtivo(servicoId);

      setServicos((prev) =>
        prev.map((s) => (s.id === servicoId ? { ...s, ativo: !s.ativo } : s))
      );
    } catch (error) {
      console.error("Erro ao alterar status:", error);
      Alert.alert("Erro", "Não foi possível alterar o status do serviço.");
    }
  };

  const handleSaveServico = async (servicoData) => {
    try {
      if (editingServico) {
        // TODO: Implementar chamada à API para editar
        // await updateServico(editingServico.id, servicoData);

        setServicos((prev) =>
          prev.map((s) =>
            s.id === editingServico.id
              ? { ...servicoData, id: editingServico.id }
              : s
          )
        );
      } else {
        // TODO: Implementar chamada à API para criar
        // const newServico = await createServico(servicoData);

        const newServico = { ...servicoData, id: Date.now() };
        setServicos((prev) => [...prev, newServico]);
      }

      setModalVisible(false);
      Alert.alert(
        "Sucesso",
        editingServico ? "Serviço atualizado!" : "Serviço criado!"
      );
    } catch (error) {
      console.error("Erro ao salvar serviço:", error);
      Alert.alert("Erro", "Não foi possível salvar o serviço.");
    }
  };

  // Funções para gerenciar categorias
  const handleAddCategoria = () => {
    setEditingCategoria(null);
    setNovaCategoria("");
    setCategoriaModalVisible(true);
  };

  const handleEditCategoria = (categoria) => {
    setEditingCategoria(categoria);
    setNovaCategoria(categoria);
    setCategoriaModalVisible(true);
  };

  const handleDeleteCategoria = (categoria) => {
    const servicosComCategoria = servicos.filter(
      (s) => s.categoria === categoria
    );

    if (servicosComCategoria.length > 0) {
      Alert.alert(
        "Categoria em uso",
        `Esta categoria está sendo usada por ${servicosComCategoria.length} serviço(s). Não é possível excluí-la.`,
        [{ text: "OK", style: "default" }]
      );
      return;
    }

    Alert.alert(
      "Confirmar Exclusão",
      `Tem certeza que deseja excluir a categoria "${categoria}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => deleteCategoria(categoria),
        },
      ]
    );
  };

  const deleteCategoria = async (categoria) => {
    try {
      // TODO: Implementar chamada à API
      // await deleteCategoriaByName(categoria);

      setCategorias((prev) => prev.filter((c) => c !== categoria));
      Alert.alert("Sucesso", "Categoria excluída com sucesso.");
    } catch (error) {
      console.error("Erro ao excluir categoria:", error);
      Alert.alert("Erro", "Não foi possível excluir a categoria.");
    }
  };

  const handleSaveCategoria = async () => {
    const nomeCategoria = novaCategoria.trim();

    if (!nomeCategoria) {
      Alert.alert("Erro", "Nome da categoria é obrigatório.");
      return;
    }

    if (
      categorias.includes(nomeCategoria) &&
      editingCategoria !== nomeCategoria
    ) {
      Alert.alert("Erro", "Esta categoria já existe.");
      return;
    }

    try {
      if (editingCategoria) {
        // Editando categoria existente
        // TODO: Implementar chamada à API
        // await updateCategoria(editingCategoria, nomeCategoria);

        // Atualizar serviços que usam a categoria antiga
        setServicos((prev) =>
          prev.map((s) =>
            s.categoria === editingCategoria
              ? { ...s, categoria: nomeCategoria }
              : s
          )
        );

        // Atualizar lista de categorias
        setCategorias((prev) =>
          prev.map((c) => (c === editingCategoria ? nomeCategoria : c))
        );

        Alert.alert("Sucesso", "Categoria atualizada com sucesso!");
      } else {
        // Criando nova categoria
        // TODO: Implementar chamada à API
        // await createCategoria(nomeCategoria);

        setCategorias((prev) => [...prev, nomeCategoria]);
        Alert.alert("Sucesso", "Categoria criada com sucesso!");
      }

      setCategoriaModalVisible(false);
      setNovaCategoria("");
      setEditingCategoria(null);
    } catch (error) {
      console.error("Erro ao salvar categoria:", error);
      Alert.alert("Erro", "Não foi possível salvar a categoria.");
    }
  };

  const categoriasList = [...new Set(servicos.map((s) => s.categoria))];
  const servicosAtivos = servicos.filter((s) => s.ativo);
  const servicosInativos = servicos.filter((s) => !s.ativo);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando serviços...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Serviços e Valores</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddServico}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={24} color={COLORS.textOnPrimary} />
          </TouchableOpacity>
        </View>

        {/* Gerenciar Categorias */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categorias</Text>
            <TouchableOpacity
              style={styles.addCategoryButton}
              onPress={handleAddCategoria}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={16} color={COLORS.textOnPrimary} />
              <Text style={styles.addCategoryButtonText}>Nova</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoriesGrid}>
            {categorias.map((categoria) => (
              <TouchableOpacity
                key={categoria}
                style={styles.categoryChip}
                onLongPress={() => handleEditCategoria(categoria)}
                activeOpacity={0.8}
              >
                <Text style={styles.categoryChipText}>{categoria}</Text>
                <TouchableOpacity
                  style={styles.categoryDeleteButton}
                  onPress={() => handleDeleteCategoria(categoria)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name="close"
                    size={14}
                    color={COLORS.textSecondary}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Serviços Ativos */}
        {servicosAtivos.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Serviços ativos</Text>
              <TouchableOpacity
                style={styles.addCategoryButton}
                onPress={handleAddServico}
                activeOpacity={0.8}
              >
                <Ionicons name="add" size={16} color={COLORS.textOnPrimary} />
                <Text style={styles.addCategoryButtonText}>Novo</Text>
              </TouchableOpacity>
            </View>
            {servicosAtivos.map((servico) => (
              <ServicoCard
                key={servico.id}
                servico={servico}
                onEdit={() => handleEditServico(servico)}
                onDelete={() => handleDeleteServico(servico.id)}
                onToggleAtivo={() => handleToggleAtivo(servico.id)}
              />
            ))}
          </View>
        )}

        {/* Serviços Inativos */}
        {servicosInativos.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Serviços Inativos</Text>
            {servicosInativos.map((servico) => (
              <ServicoCard
                key={servico.id}
                servico={servico}
                onEdit={() => handleEditServico(servico)}
                onDelete={() => handleDeleteServico(servico.id)}
                onToggleAtivo={() => handleToggleAtivo(servico.id)}
              />
            ))}
          </View>
        )}

        {/* Empty State */}
        {servicos.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="construct-outline"
              size={64}
              color={COLORS.textSecondary}
            />
            <Text style={styles.emptyTitle}>Nenhum serviço cadastrado</Text>
            <Text style={styles.emptySubtitle}>
              Adicione seus primeiros serviços para começar a criar orçamentos
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={handleAddServico}
              activeOpacity={0.8}
            >
              <Text style={styles.emptyButtonText}>Adicionar Serviço</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Modal de Serviço */}
      <ServicoModal
        visible={modalVisible}
        servico={editingServico}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveServico}
        categorias={categorias}
      />

      {/* Modal de Categoria */}
      <Modal
        visible={categoriaModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setCategoriaModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingCategoria ? "Editar Categoria" : "Nova Categoria"}
              </Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setCategoriaModalVisible(false)}
                activeOpacity={0.8}
              >
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <Text style={styles.inputLabel}>Nome da Categoria</Text>
              <TextInput
                style={styles.modalInput}
                value={novaCategoria}
                onChangeText={setNovaCategoria}
                placeholder="Ex: Elétrica, Motor, etc."
                placeholderTextColor={COLORS.textSecondary}
                autoFocus
              />
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setCategoriaModalVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.modalCancelButtonText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalSaveButton}
                onPress={handleSaveCategoria}
                activeOpacity={0.8}
              >
                <Text style={styles.modalSaveButtonText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.surface,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  addCategoryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  addCategoryButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 12,
    fontWeight: "600",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  categoryChipText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },
  categoryDeleteButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  // Estilos do Modal de Categoria
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    width: "100%",
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  modalContent: {
    padding: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.textPrimary,
    minHeight: 48,
  },
  modalFooter: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },
  modalCancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  modalCancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  modalSaveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  modalSaveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
  },
});
