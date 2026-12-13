import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import {
  desativarUsuario,
  ativarUsuario,
  excluirUsuario,
  resetarSenhaUsuario,
} from "../services/adminService";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";

UserList.propTypes = {
  usuarios: PropTypes.array.isRequired,
  onRefresh: PropTypes.func.isRequired,
};

export default function UserList({ usuarios, onRefresh }) {
  const [loading, setLoading] = useState(false);
  const [loadingUserId, setLoadingUserId] = useState(null);

  const handleDesativar = async (uid) => {
    try {
      setLoading(true);
      setLoadingUserId(uid);
      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      await desativarUsuario(uid);
      Alert.alert("Sucesso", "Usuário desativado com sucesso");
      onRefresh();
    } catch (err) {
      console.error("Erro ao desativar o usuário:", err);
      Alert.alert("Erro", "Erro ao desativar usuário");
    } finally {
      setLoading(false);
      setLoadingUserId(null);
    }
  };

  const handleResetarSenha = async (uid) => {
    try {
      console.log(uid);
      setLoading(true);
      setLoadingUserId(uid);
      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      await resetarSenhaUsuario(uid);
      Alert.alert("Sucesso", "Senha do usuário resetada com sucesso");
      onRefresh();
    } catch (err) {
      console.error("Erro ao resetar a senha do usuário:", err);
      Alert.alert("Erro", "Erro ao resetar senha do usuário");
    } finally {
      setLoading(false);
      setLoadingUserId(null);
    }
  };

  const handleAtivar = async (uid) => {
    try {
      setLoading(true);
      setLoadingUserId(uid);
      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      await ativarUsuario(uid);
      Alert.alert("Sucesso", "Usuário ativado com sucesso");
      onRefresh();
    } catch (err) {
      console.error("Erro ao ativar o usuário:", err);
      Alert.alert("Erro", "Erro ao ativar usuário");
    } finally {
      setLoading(false);
      setLoadingUserId(null);
    }
  };

  const executeExclusao = async (uid) => {
    try {
      setLoading(true);
      setLoadingUserId(uid);
      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      await excluirUsuario(uid);
      Alert.alert("Sucesso", "Usuário excluído com sucesso");
      onRefresh();
    } catch (err) {
      console.error("Erro ao excluir o usuário:", err);
      Alert.alert("Erro", "Erro ao excluir usuário");
    } finally {
      setLoading(false);
      setLoadingUserId(null);
    }
  };

  const handleExcluir = (uid) => {
    Alert.alert(
      "Confirmar exclusão",
      "Tem certeza que deseja excluir permanentemente este usuário?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            executeExclusao(uid);
          },
        },
      ]
    );
  };

  const renderActionButton = (title, color, onPress, uid, type = "default") => {
    const isLoading = loading && loadingUserId === uid;

    const buttonStyles = [
      styles.actionButton,
      type === "primary" && styles.primaryButton,
      type === "warning" && styles.warningButton,
      type === "success" && styles.successButton,
      type === "danger" && styles.dangerButton,
      isLoading && styles.disabledButton,
    ];

    const textStyles = [
      styles.actionButtonText,
      type === "primary" && styles.primaryButtonText,
      type === "warning" && styles.warningButtonText,
      type === "success" && styles.successButtonText,
      type === "danger" && styles.dangerButtonText,
      isLoading && styles.disabledButtonText,
    ];

    return (
      <TouchableOpacity
        style={buttonStyles}
        onPress={onPress}
        disabled={isLoading}
        activeOpacity={0.8}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={COLORS.textOnPrimary} />
        ) : (
          <Text style={textStyles}>{title}</Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={styles.userInfo}>
        <View style={styles.userHeader}>
          <Text style={styles.nome}>{item.nome}</Text>
          <View
            style={[
              styles.statusBadge,
              item.ativo === false ? styles.inactiveBadge : styles.activeBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                item.ativo === false ? styles.inactiveText : styles.activeText,
              ]}
            >
              {item.ativo === false ? "Inativo" : "Ativo"}
            </Text>
          </View>
        </View>
        <Text style={styles.email}>{item.email}</Text>
      </View>

      <View style={styles.actions}>
        {item.ativo !== false ? (
          <>
            {renderActionButton(
              "Resetar Senha",
              null,
              () => handleResetarSenha(item.uid),
              item.uid,
              "primary"
            )}
            {renderActionButton(
              "Desativar",
              null,
              () => handleDesativar(item.uid),
              item.uid,
              "warning"
            )}
          </>
        ) : (
          <>
            {renderActionButton(
              "Ativar",
              null,
              () => handleAtivar(item.uid),
              item.uid,
              "success"
            )}
            {renderActionButton(
              "Excluir",
              null,
              () => handleExcluir(item.uid),
              item.uid,
              "danger"
            )}
          </>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {usuarios.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Nenhum usuário encontrado</Text>
        </View>
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.uid}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 16,
  },
  item: {
    backgroundColor: COLORS.surface,
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  userInfo: {
    flex: 1,
    marginBottom: 16,
  },
  userHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  nome: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
    flex: 1,
  },
  email: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "400",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 60,
    alignItems: "center",
  },
  activeBadge: {
    backgroundColor: COLORS.accent,
  },
  inactiveBadge: {
    backgroundColor: COLORS.warning,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  activeText: {
    color: COLORS.textOnPrimary,
  },
  inactiveText: {
    color: COLORS.textOnPrimary,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    flexWrap: "wrap",
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 80,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  primaryButtonText: {
    color: COLORS.textOnPrimary,
  },
  warningButton: {
    backgroundColor: COLORS.warning,
    borderColor: COLORS.warning,
  },
  warningButtonText: {
    color: COLORS.textOnPrimary,
  },
  successButton: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  successButtonText: {
    color: COLORS.textOnPrimary,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },
  dangerButtonText: {
    color: COLORS.textOnPrimary,
  },
  disabledButton: {
    backgroundColor: COLORS.textDisabled,
    borderColor: COLORS.textDisabled,
  },
  disabledButtonText: {
    color: COLORS.textOnPrimary,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
});
