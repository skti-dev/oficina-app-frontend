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
import usePedidosOficina from "../hooks/usePedidosOficina";
import PedidosSearch from "../components/PedidosSearch";
import OficinaPedidosTable from "../components/OficinaPedidosTable";
import PedidosPagination from "../components/PedidosPagination";
import EmptyTableState from "../components/EmptyTableState";
import OficinaPedidoDetailsModal from "../components/OficinaPedidoDetailsModal";
import OficinaStatusUpdateModal from "../components/OficinaStatusUpdateModal";
import { COLORS } from "../constants/colors";

OficinaListarPedidosScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function OficinaListarPedidosScreen({ navigation }) {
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
    atualizarStatus,
    statusOpcoesPromise,
  } = usePedidosOficina();

  const [pedidoSelecionado, setPedidoSelecionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [mostrarStatusModal, setMostrarStatusModal] = useState(false);

  const abrirDetalhesPedido = (pedido) => {
    setPedidoSelecionado(pedido);
    setMostrarModal(true);
  };

  const fecharModal = () => {
    setMostrarModal(false);
    setPedidoSelecionado(null);
  };

  const abrirStatusModal = () => {
    setMostrarModal(false); // Fecha o modal de detalhes
    setMostrarStatusModal(true); // Abre o modal de status
  };

  const fecharStatusModal = () => {
    setMostrarStatusModal(false);
    setMostrarModal(true); // Reabre o modal de detalhes
  };

  const handleStatusUpdate = async (pedidoId, novoStatus, observacao) => {
    await atualizarStatus(pedidoId, novoStatus, observacao);
    setMostrarStatusModal(false);
    setMostrarModal(false);
    setPedidoSelecionado(null);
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
        <OficinaPedidosTable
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
          <Text style={styles.title}>Lista de Pedidos</Text>
          <Text style={styles.subtitle}>
            Gerencie todos os pedidos da oficina
          </Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate("OficinaCriarOrcamento")}
          >
            <Text style={styles.primaryButtonText}>+ Criar Novo Pedido</Text>
          </TouchableOpacity>
        </View>

        <PedidosSearch
          inputSearch={inputSearch}
          onInputChange={setInputSearch}
          onSearch={handleBuscar}
        />

        <View style={styles.contentContainer}>{renderContent()}</View>
      </ScrollView>

      <OficinaPedidoDetailsModal
        visible={mostrarModal}
        pedido={pedidoSelecionado}
        onClose={fecharModal}
        onOpenStatusModal={abrirStatusModal}
      />

      <OficinaStatusUpdateModal
        visible={mostrarStatusModal}
        onClose={fecharStatusModal}
        pedidoId={pedidoSelecionado?.id}
        currentStatus={pedidoSelecionado?.status}
        statusOpcoesPromise={statusOpcoesPromise}
        onStatusUpdate={handleStatusUpdate}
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
  actionsContainer: {
    marginBottom: 24,
  },
  primaryButton: {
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
  primaryButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 16,
    fontWeight: "600",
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
