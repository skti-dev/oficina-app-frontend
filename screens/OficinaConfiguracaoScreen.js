import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

OficinaConfiguracaoScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function OficinaConfiguracaoScreen({ navigation }) {
  const configSections = [
    {
      id: 1,
      title: "Informações da Oficina",
      subtitle: "Nome, endereço, contatos e redes sociais",
      icon: "business",
      route: "OficinaConfigurarInfo",
      color: COLORS.primary,
    },
    {
      id: 2,
      title: "Serviços e Valores",
      subtitle: "Gerenciar catálogo de serviços e preços",
      icon: "construct",
      route: "OficinaConfigurarServicos",
      color: COLORS.accent,
    },
    {
      id: 3,
      title: "Base de Conhecimento IA",
      subtitle: "Configurar informações para assistente virtual",
      icon: "brain",
      route: "OficinaConfigurarIA",
      color: "#8B5CF6",
    },
    {
      id: 4,
      title: "Redefinir Senha",
      subtitle: "Alterar senha de acesso ao sistema",
      icon: "key",
      route: "OficinaRedefinirSenha",
      color: COLORS.warning,
    },
  ];

  const renderConfigCard = (config) => (
    <TouchableOpacity
      key={config.id}
      style={styles.configCard}
      onPress={() => navigation.navigate(config.route)}
      activeOpacity={0.8}
    >
      <View style={styles.configCardContent}>
        <View
          style={[styles.configIcon, { backgroundColor: `${config.color}15` }]}
        >
          <Ionicons name={config.icon} size={28} color={config.color} />
        </View>
        <View style={styles.configTextContainer}>
          <Text style={styles.configTitle}>{config.title}</Text>
          <Text style={styles.configSubtitle}>{config.subtitle}</Text>
        </View>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={COLORS.textSecondary}
        />
      </View>
    </TouchableOpacity>
  );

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
          <Text style={styles.brandName}>AutoPrime</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Configurações</Text>
          <Text style={styles.subtitle}>
            Personalize sua oficina e configure o sistema
          </Text>
        </View>

        {/* Configuration Cards */}
        <View style={styles.configContainer}>
          {configSections.map(renderConfigCard)}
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
  brandName: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  placeholder: {
    width: 40,
  },
  titleContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "400",
    lineHeight: 24,
  },
  configContainer: {
    gap: 16,
  },
  configCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  configCardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  configIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  configTextContainer: {
    flex: 1,
  },
  configTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  configSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "400",
    lineHeight: 20,
  },
});
