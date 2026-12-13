import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Linking,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import PropTypes from "prop-types";
import { useUser } from "../contexts/UserContext";
import {
  useOficinaInfo,
  formatEndereco,
  formatTelefone,
  formatPrecoRange,
  formatHorarios,
} from "../hooks/useOficinaInfo";
import { COLORS } from "../constants/colors";

LandingScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function LandingScreen({ navigation }) {
  const { user } = useUser();
  const { loading, oficinaInfo, refetch } = useOficinaInfo();

  const handleHeaderPress = () => {
    if (user) {
      // Usuário logado - navegar para home
      const homeRoute = getHomeRoute(user);
      navigation.navigate(homeRoute);
    } else {
      // Usuário não logado - navegar para login
      navigation.navigate("Login");
    }
  };

  const getHomeRoute = (user) => {
    if (user.tipo === "cliente") return "ClienteHome";
    if (user.tipo === "oficina") return "OficinaHome";
    if (user.tipo === "admin") return "AdminHome";
    return "Login";
  };

  const handleSocialMediaPress = (url) => {
    Linking.openURL(url).catch((err) => {
      console.error("Erro ao abrir URL:", err);
      Alert.alert("Erro", "Não foi possível abrir o link.");
    });
  };

  const handleContactPress = (type, value) => {
    let url = "";
    switch (type) {
      case "phone":
        url = `tel:${value.replace(/\D/g, "")}`;
        break;
      case "whatsapp":
        url = `whatsapp://send?phone=${value.replace(/\D/g, "")}`;
        break;
      case "email":
        url = `mailto:${value}`;
        break;
      default:
        return;
    }

    Linking.openURL(url).catch((err) => {
      console.error("Erro ao abrir contato:", err);
      Alert.alert("Erro", "Não foi possível abrir o contato.");
    });
  };

  const handleFloatingButtonPress = () => {
    if (user) {
      // Usuário logado - chat com IA
      Alert.alert(
        "Chat IA",
        "Iniciando conversa com nossa IA especializada em automóveis"
      );
    } else {
      // Usuário não logado - mostrar opções
      Alert.alert(
        "Chat IA",
        "Para usar nosso chat IA, você precisa estar logado.",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Fazer Login", onPress: () => navigation.navigate("Login") },
          {
            text: "Criar Conta",
            onPress: () => navigation.navigate("ClienteCadastro"),
          },
        ]
      );
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando informações...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!oficinaInfo) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color={COLORS.error} />
          <Text style={styles.errorTitle}>Erro ao carregar</Text>
          <Text style={styles.errorText}>
            Não foi possível carregar as informações da oficina.
          </Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={refetch}
            activeOpacity={0.8}
          >
            <Text style={styles.retryButtonText}>Tentar Novamente</Text>
          </TouchableOpacity>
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
        <LinearGradient
          colors={COLORS.gradientHeader}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleHeaderPress}
            activeOpacity={0.8}
          >
            <Text style={styles.logoText}>AutoPrime</Text>
            <Text style={styles.headerSubtext}>
              {user ? `Olá, ${user.nome}` : "Entrar"}
            </Text>
          </TouchableOpacity>
          {user && (
            <TouchableOpacity
              style={styles.profileButton}
              onPress={handleHeaderPress}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#2F2F46", "#3A3A58"]}
                style={styles.profileButtonGradient}
              >
                <Ionicons name="person-circle" size={28} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>
          )}
        </LinearGradient>

        {/* Hero Section */}
        <LinearGradient
          colors={COLORS.gradientHero}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroSection}
        >
          <View style={styles.heroContent}>
            <Text style={styles.oficinaTitle}>{oficinaInfo.nome}</Text>
            <View style={styles.enderecoContainer}>
              <View style={styles.locationIconContainer}>
                <Ionicons name="location" size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.enderecoText}>
                {formatEndereco(oficinaInfo.endereco)}
              </Text>
            </View>
            <View style={styles.sobreContainer}>
              <Text style={styles.sobreText}>{oficinaInfo.sobre.texto}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Serviços */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nossos Serviços</Text>
            <View style={styles.titleUnderline} />
          </View>
          <View style={styles.servicosGrid}>
            {oficinaInfo.servicos.map((servico, index) => (
              <TouchableOpacity
                key={servico.id}
                style={[
                  styles.servicoCard,
                  {
                    transform: [{ scale: 1 }],
                    opacity: 1,
                  },
                ]}
                activeOpacity={0.95}
                onPress={() => {
                  // Animação de feedback visual
                }}
              >
                <LinearGradient
                  colors={
                    servico.destaque
                      ? COLORS.gradientPrimary
                      : COLORS.gradientSecondary
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.servicoCardGradient,
                    servico.destaque && styles.servicoCardDestaque,
                  ]}
                >
                  <View
                    style={[
                      styles.servicoIconContainer,
                      servico.destaque && styles.servicoIconContainerDestaque,
                    ]}
                  >
                    <Ionicons
                      name={servico.icone}
                      size={28}
                      color={
                        servico.destaque ? COLORS.textOnPrimary : COLORS.primary
                      }
                    />
                  </View>
                  <Text
                    style={[
                      styles.servicoTitle,
                      servico.destaque && styles.servicoTitleDestaque,
                    ]}
                  >
                    {servico.titulo}
                  </Text>
                  <Text
                    style={[
                      styles.servicoDescription,
                      servico.destaque && styles.servicoDescriptionDestaque,
                    ]}
                  >
                    {servico.descricao}
                  </Text>
                  {(servico.precoMinimo > 0 || servico.precoMaximo > 0) && (
                    <View
                      style={[
                        styles.servicoPrecoContainer,
                        servico.destaque &&
                          styles.servicoPrecoContainerDestaque,
                      ]}
                    >
                      <Text
                        style={[
                          styles.servicoPreco,
                          servico.destaque && styles.servicoPrecoDestaque,
                        ]}
                      >
                        {formatPrecoRange(
                          servico.precoMinimo,
                          servico.precoMaximo
                        )}
                      </Text>
                    </View>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Contatos */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Contato</Text>
            <View style={styles.titleUnderline} />
          </View>

          {/* Horários */}
          <LinearGradient
            colors={COLORS.gradientHero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.horariosContainer}
          >
            <View style={styles.horariosHeader}>
              <Ionicons name="time" size={24} color={COLORS.primary} />
              <Text style={styles.horariosTitle}>
                Horários de Funcionamento
              </Text>
            </View>
            <View style={styles.horariosContent}>
              {formatHorarios(oficinaInfo.horarios).map((item, index) => (
                <View key={index} style={styles.horarioItem}>
                  <Text style={styles.horarioDia}>{item.dia}:</Text>
                  <Text style={styles.horarioHorario}>{item.horario}</Text>
                </View>
              ))}
              {oficinaInfo.horarios.observacoes && (
                <Text style={styles.horariosObservacao}>
                  * {oficinaInfo.horarios.observacoes}
                </Text>
              )}
            </View>
          </LinearGradient>

          {/* Contatos Diretos */}
          <View style={styles.contatosContainer}>
            <TouchableOpacity
              style={styles.contatoItem}
              onPress={() => handleContactPress("phone", oficinaInfo.telefone)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={COLORS.phoneGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.contatoItemGradient}
              >
                <View
                  style={[
                    styles.contatoIconContainer,
                    { backgroundColor: `${COLORS.primary}20` },
                  ]}
                >
                  <Ionicons name="call" size={22} color={COLORS.primary} />
                </View>
                <View style={styles.contatoTextContainer}>
                  <Text style={styles.contatoLabel}>Telefone</Text>
                  <Text style={styles.contatoText}>
                    {formatTelefone(oficinaInfo.telefone)}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.textSecondary}
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contatoItem}
              onPress={() =>
                handleContactPress("whatsapp", oficinaInfo.whatsapp)
              }
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={COLORS.whatsappGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.contatoItemGradient}
              >
                <View
                  style={[
                    styles.contatoIconContainer,
                    { backgroundColor: `${COLORS.whatsappPrimary}30` },
                  ]}
                >
                  <Ionicons
                    name="logo-whatsapp"
                    size={22}
                    color={COLORS.whatsappPrimary}
                  />
                </View>
                <View style={styles.contatoTextContainer}>
                  <Text style={styles.contatoLabel}>WhatsApp</Text>
                  <Text style={styles.contatoText}>Enviar mensagem</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.textSecondary}
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contatoItem}
              onPress={() => handleContactPress("email", oficinaInfo.email)}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={COLORS.emailGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.contatoItemGradient}
              >
                <View
                  style={[
                    styles.contatoIconContainer,
                    { backgroundColor: `${COLORS.emailPrimary}30` },
                  ]}
                >
                  <Ionicons name="mail" size={22} color={COLORS.emailPrimary} />
                </View>
                <View style={styles.contatoTextContainer}>
                  <Text style={styles.contatoLabel}>E-mail</Text>
                  <Text style={styles.contatoText}>{oficinaInfo.email}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.textSecondary}
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Redes Sociais */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nos Acompanhe</Text>
            <View style={styles.titleUnderline} />
          </View>
          <View style={styles.redesSociaisContainer}>
            {oficinaInfo.redesSociais.instagram.ativo && (
              <TouchableOpacity
                style={styles.redeSocialButton}
                onPress={() =>
                  handleSocialMediaPress(oficinaInfo.redesSociais.instagram.url)
                }
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={COLORS.instagramGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.redeSocialGradient}
                >
                  <Ionicons
                    name="logo-instagram"
                    size={28}
                    color={COLORS.textOnPrimary}
                  />
                  <Text style={styles.redeSocialText}>Instagram</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}

            {oficinaInfo.redesSociais.facebook.ativo && (
              <TouchableOpacity
                style={styles.redeSocialButton}
                onPress={() =>
                  handleSocialMediaPress(oficinaInfo.redesSociais.facebook.url)
                }
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={COLORS.facebookGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.redeSocialGradient}
                >
                  <Ionicons
                    name="logo-facebook"
                    size={28}
                    color={COLORS.textOnPrimary}
                  />
                  <Text style={styles.redeSocialText}>Facebook</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}

            {oficinaInfo.redesSociais.googleMaps.ativo && (
              <TouchableOpacity
                style={styles.redeSocialButton}
                onPress={() =>
                  handleSocialMediaPress(
                    oficinaInfo.redesSociais.googleMaps.url
                  )
                }
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={COLORS.mapsGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.redeSocialGradient}
                >
                  <Ionicons name="map" size={28} color={COLORS.textOnPrimary} />
                  <Text style={styles.redeSocialText}>Localização</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Botão Flutuante - Chat IA */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={handleFloatingButtonPress}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={COLORS.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.floatingButtonGradient}
        >
          <Ionicons
            name="chatbubble-ellipses"
            size={32}
            color={COLORS.textOnPrimary}
          />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundLight,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    backgroundColor: COLORS.backgroundLight,
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 16,
    backgroundColor: COLORS.backgroundLight,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.error,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  retryButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  headerButton: {
    flex: 1,
  },
  logoText: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.primary,
    textShadowColor: COLORS.shadow,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  headerSubtext: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: "500",
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  profileButtonGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  heroSection: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  heroContent: {
    alignItems: "center",
  },
  oficinaTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: "center",
    textShadowColor: COLORS.shadow,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  enderecoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    gap: 12,
  },
  locationIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
  },
  enderecoText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  sobreContainer: {
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
    marginHorizontal: 16,
  },
  sobreText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    lineHeight: 26,
    textAlign: "center",
    fontWeight: "400",
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  sectionHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.primary,
    textAlign: "center",
    marginBottom: 8,
  },
  titleUnderline: {
    width: 40,
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  servicosGrid: {
    gap: 20,
  },
  servicoCard: {
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  servicoCardGradient: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(47,47,70,0.1)",
  },
  servicoCardDestaque: {
    borderColor: "rgba(255,255,255,0.2)",
  },
  servicoIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  servicoIconContainerDestaque: {
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  servicoTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 12,
    textAlign: "center",
  },
  servicoTitleDestaque: {
    color: COLORS.textOnPrimary,
  },
  servicoDescription: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 12,
  },
  servicoDescriptionDestaque: {
    color: "rgba(255,255,255,0.85)",
  },
  servicoPrecoContainer: {
    backgroundColor: `${COLORS.primary}10`,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  servicoPrecoContainerDestaque: {
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  servicoPreco: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "700",
    textAlign: "center",
  },
  servicoPrecoDestaque: {
    color: COLORS.textOnPrimary,
  },
  horariosContainer: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  horariosHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  horariosTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
  },
  horariosContent: {
    gap: 8,
  },
  horarioItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  horarioDia: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: "600",
    flex: 1,
  },
  horarioHorario: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  horariosObservacao: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontStyle: "italic",
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(47,47,70,0.1)",
  },
  contatosContainer: {
    gap: 16,
  },
  contatoItem: {
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  contatoItemGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    gap: 16,
  },
  contatoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  contatoTextContainer: {
    flex: 1,
  },
  contatoLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: "500",
    marginBottom: 2,
  },
  contatoText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: "600",
  },
  redesSociaisContainer: {
    flexDirection: "column",
    gap: 16,
  },
  redeSocialButton: {
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  redeSocialGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderRadius: 16,
    gap: 16,
  },
  redeSocialText: {
    fontSize: 16,
    color: COLORS.textOnPrimary,
    fontWeight: "600",
  },
  floatingButton: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  floatingButtonGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
});
