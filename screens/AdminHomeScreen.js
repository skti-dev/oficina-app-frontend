import React, { useEffect, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useUser } from "../contexts/UserContext";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";

AdminHomeScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function AdminHomeScreen({ navigation }) {
  const { loadingUser, user, fetchUserInfo, setUser, logout } = useUser();

  const exit = () => {
    logout();
    setUser(null);
    navigation.replace("Login");
  };

  useFocusEffect(
    useCallback(() => {
      if (!user) fetchUserInfo("admin");
    }, [])
  );

  useEffect(() => {
    if (!user && !loadingUser) {
      navigation.replace("Login");
    }
  }, [user, loadingUser]);

  if (loadingUser) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingContent}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando...</Text>
        </View>
      </View>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.brandName}>AutoPrime</Text>
            <Text style={styles.businessType}>Administração</Text>
          </View>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={exit}
            activeOpacity={0.8}
          >
            <Text style={styles.logoutButtonText}>Sair</Text>
          </TouchableOpacity>
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Painel Administrativo</Text>
          <Text style={styles.welcomeName}>{user.nome}</Text>
          <Text style={styles.welcomeSubtitle}>
            Gerencie oficinas e clientes da plataforma
          </Text>
        </View>

        {/* Actions Section */}
        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Gerenciamento</Text>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AdminVerOficinas")}
            activeOpacity={0.8}
          >
            <View style={styles.actionCardContent}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>🏪</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Visualizar Oficinas</Text>
                <Text style={styles.actionSubtitle}>
                  Gerenciar todas as oficinas cadastradas
                </Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AdminCadastrarOficina")}
            activeOpacity={0.8}
          >
            <View style={styles.actionCardContent}>
              <View style={[styles.actionIcon, styles.primaryIcon]}>
                <Text style={styles.actionIconText}>➕</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Cadastrar Oficina</Text>
                <Text style={styles.actionSubtitle}>
                  Adicionar nova oficina à plataforma
                </Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AdminVerClientes")}
            activeOpacity={0.8}
          >
            <View style={styles.actionCardContent}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>👥</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Visualizar Clientes</Text>
                <Text style={styles.actionSubtitle}>
                  Gerenciar todos os clientes cadastrados
                </Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </View>
          </TouchableOpacity>

          {/* Placeholder para futuras funcionalidades */}
          <TouchableOpacity
            style={[styles.actionCard, styles.actionCardDisabled]}
            activeOpacity={0.6}
          >
            <View style={styles.actionCardContent}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>📊</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={[styles.actionTitle, styles.disabledText]}>
                  Relatórios Gerais
                </Text>
                <Text style={[styles.actionSubtitle, styles.disabledText]}>
                  Em breve - Dashboard com métricas da plataforma
                </Text>
              </View>
              <Text style={[styles.actionArrow, styles.disabledText]}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("Landing")}
            activeOpacity={0.8}
          >
            <View style={styles.actionCardContent}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>🏠</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Página Inicial</Text>
                <Text style={styles.actionSubtitle}>
                  Visualizar página inicial da oficina
                </Text>
              </View>
              <Text style={styles.actionArrow}>→</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContent: {
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  scrollContainer: {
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
  logoContainer: {
    flex: 1,
  },
  brandName: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  businessType: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: "600",
    marginTop: 2,
  },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.error,
    backgroundColor: COLORS.surface,
  },
  logoutButtonText: {
    fontSize: 14,
    color: COLORS.error,
    fontWeight: "600",
  },
  welcomeContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    shadowColor: COLORS.shadowDark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeTitle: {
    fontSize: 18,
    color: COLORS.textSecondary,
    fontWeight: "500",
    marginBottom: 4,
  },
  welcomeName: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "400",
  },
  actionsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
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
  actionCardDisabled: {
    opacity: 0.6,
  },
  actionCardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  primaryIcon: {
    backgroundColor: COLORS.primary,
  },
  actionIconText: {
    fontSize: 24,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "400",
  },
  actionArrow: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: "600",
  },
  disabledText: {
    color: COLORS.textDisabled,
  },
});
