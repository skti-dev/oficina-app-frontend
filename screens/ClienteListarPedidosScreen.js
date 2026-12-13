import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import PropTypes from "prop-types";
import usePedidosCliente from "../hooks/usePedidosCliente";
import PedidosSearch from "../components/PedidosSearch";
import ClientePedidosTable from "../components/ClientePedidosTable";
import PedidosPagination from "../components/PedidosPagination";
import EmptyTableState from "../components/EmptyTableState";
import ClientePedidoDetailsModal from "../components/ClientePedidoDetailsModal";
import ClienteAvaliarPedidoModal from "../components/ClienteAvaliarPedidoModal";
import { COLORS } from "../constants/colors";

ClienteListarPedidosScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function ClienteListarPedidosScreen({ navigation }) {
  const {
    pedidos,
    loading,
    inputSearch,
    setInputSearch,
    sortBy,
    sortOrder,
    page,
    cursors,
    handleBuscar,
    handleSort,
    loadNextPage,
    avaliarPedido,
  } = usePedidosCliente();

  const [pedidoSelecionado, setPedidoSelecionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [avaliarPedidoModalVisible, setAvaliarPedidoModalVisible] =
    useState(false);

  const abrirDetalhesPedido = (pedido) => {
    setPedidoSelecionado(pedido);
    setMostrarModal(true);
  };

  const fecharModal = () => {
    setMostrarModal(false);
    setPedidoSelecionado(null);
  };

  const abrirAvaliarPedidoModal = () => {
    setMostrarModal(false); // Fechar modal de detalhes
    setAvaliarPedidoModalVisible(true); // Abrir modal de avaliar
  };

  const fecharAvaliarPedidoModal = () => {
    setAvaliarPedidoModalVisible(false);
    setPedidoSelecionado(null);
  };

  const handleAvaliarPedido = async (pedidoId, avaliacao, feedback) => {
    await avaliarPedido(pedidoId, avaliacao, feedback);
    fecharAvaliarPedidoModal();
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando pedidos...</Text>
        </View>
      );
    }

    if (pedidos.length === 0) {
      return (
        <EmptyTableState message="Nenhum pedido encontrado">
          <PedidosPagination
            cursors={cursors}
            currentPage={page}
            onPageChange={loadNextPage}
          />
        </EmptyTableState>
      );
    }

    return (
      <>
        <ClientePedidosTable
          pedidos={pedidos}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
          onViewDetails={abrirDetalhesPedido}
        />
        <PedidosPagination
          cursors={cursors}
          currentPage={page}
          onPageChange={loadNextPage}
        />
      </>
    );
  };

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
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.brandName}>AutoPrime</Text>
        </View>

        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Meus Pedidos</Text>
          <Text style={styles.subtitle}>
            Acompanhe o status dos seus serviços
          </Text>
        </View>

        {/* Search Section */}
        <View style={styles.searchContainer}>
          <PedidosSearch
            inputSearch={inputSearch}
            onInputChange={setInputSearch}
            onSearch={handleBuscar}
          />
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>{renderContent()}</View>
      </ScrollView>

      <ClientePedidoDetailsModal
        visible={mostrarModal}
        pedido={pedidoSelecionado}
        onClose={fecharModal}
        onAvaliarPedido={abrirAvaliarPedidoModal}
      />

      <ClienteAvaliarPedidoModal
        visible={avaliarPedidoModalVisible}
        onClose={fecharAvaliarPedidoModal}
        pedidoId={pedidoSelecionado?.id}
        onUpdate={handleAvaliarPedido}
        currentAvaliacao={pedidoSelecionado?.avaliacao || ""}
        currentFeedback={pedidoSelecionado?.feedback || ""}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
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
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: "600",
  },
  brandName: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  titleContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "400",
  },
  searchContainer: {
    marginBottom: 24,
  },
  contentContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
});
