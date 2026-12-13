import React, { useEffect, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useUser } from "../contexts/UserContext";
import { COLORS } from "../constants/colors";
import PropTypes from "prop-types";

ClienteHomeScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function ClienteHomeScreen({ navigation }) {
  const { loadingUser, user, fetchUserInfo, setUser, logout } = useUser();

  const exit = () => {
    logout();
    setUser(null);
    navigation.replace("Login");
  };

  useFocusEffect(
    useCallback(() => {
      if (!user) fetchUserInfo("cliente");
    }, [])
  );

  useEffect(() => {
    if (!user && !loadingUser) {
      navigation.replace("Login");
    }

    if (user) {
      if (!user.ativo) {
        Alert.alert(
          "Sua conta está inativa. Por favor, entre em contato com o suporte."
        );
        navigation.replace("Login");
      }
      if (user.resetPassword) {
        navigation.navigate("ClienteRedefinirSenha");
      }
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
          </View>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={exit}
            activeOpacity={0.8}
          >
            <Text style={styles.logoutButtonText}>← Sair</Text>
          </TouchableOpacity>
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Bem-vindo!</Text>
          <Text style={styles.welcomeName}>{user.nome}</Text>
          <Text style={styles.welcomeSubtitle}>
            O que você gostaria de fazer hoje?
          </Text>
        </View>

        {/* Actions Section */}
        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Seus Serviços</Text>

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

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("ClienteListarPedidos")}
            activeOpacity={0.8}
          >
            <View style={styles.actionCardContent}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>📋</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Meus Pedidos</Text>
                <Text style={styles.actionSubtitle}>
                  Visualizar e acompanhar seus pedidos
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
                <Text style={styles.actionIconText}>🚗</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={[styles.actionTitle, styles.disabledText]}>
                  Novo Orçamento
                </Text>
                <Text style={[styles.actionSubtitle, styles.disabledText]}>
                  Em breve - Solicitar novo orçamento
                </Text>
              </View>
              <Text style={[styles.actionArrow, styles.disabledText]}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, styles.actionCardDisabled]}
            activeOpacity={0.6}
          >
            <View style={styles.actionCardContent}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>📞</Text>
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={[styles.actionTitle, styles.disabledText]}>
                  Contato
                </Text>
                <Text style={[styles.actionSubtitle, styles.disabledText]}>
                  Em breve - Falar com nossa equipe
                </Text>
              </View>
              <Text style={[styles.actionArrow, styles.disabledText]}>→</Text>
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
