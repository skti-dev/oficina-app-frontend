import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PropTypes from "prop-types";
import { COLORS } from "../constants/colors";

OficinaConfigurarInfoScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function OficinaConfigurarInfoScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  // Informações básicas
  const [nomeOficina, setNomeOficina] = useState("");
  const [descricao, setDescricao] = useState("");

  // Endereço
  const [endereco, setEndereco] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [cep, setCep] = useState("");

  // Contatos
  const [telefone, setTelefone] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Horário de funcionamento
  const [horarioSemana, setHorarioSemana] = useState("");
  const [horarioSabado, setHorarioSabado] = useState("");
  const [horarioDomingo, setHorarioDomingo] = useState("");

  // Redes sociais
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const [googleMaps, setGoogleMaps] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    loadOficinaInfo();
  }, []);

  const loadOficinaInfo = async () => {
    try {
      setLoadingData(true);
      // TODO: Implementar chamada à API
      // const data = await getOficinaConfiguracoes();

      // Dados mockados para desenvolvimento
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simular dados carregados
      setNomeOficina("AutoPrime - Oficina Automotiva");
      setDescricao(
        "Especializada em funilaria e pintura com mais de 10 anos de experiência"
      );
      setEndereco("Rua das Palmeiras, 123");
      setBairro("Centro");
      setCidade("São Paulo");
      setEstado("SP");
      setCep("01234-567");
      setTelefone("(11) 3456-7890");
      setCelular("(11) 98765-4321");
      setEmail("contato@autoprime.example");
      setWhatsapp("5511987654321");
      setHorarioSemana("Segunda à Sexta: 8h às 18h");
      setHorarioSabado("Sábado: 8h às 12h");
      setHorarioDomingo("Domingo: Fechado");
      setInstagram("@autoprime.exemplo");
      setFacebook("AutoPrimeOficina");
      setGoogleMaps("https://maps.google.com/?q=AutoPrime+Oficina");
      setWebsite("https://autoprime.example");
    } catch (error) {
      console.error("Erro ao carregar informações:", error);
      Alert.alert(
        "Erro",
        "Não foi possível carregar as informações da oficina."
      );
    } finally {
      setLoadingData(false);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const data = {
        nomeOficina,
        descricao,
        endereco: {
          rua: endereco,
          bairro,
          cidade,
          estado,
          cep,
        },
        contatos: {
          telefone,
          celular,
          email,
          whatsapp,
        },
        horarios: {
          semana: horarioSemana,
          sabado: horarioSabado,
          domingo: horarioDomingo,
        },
        redesSociais: {
          instagram,
          facebook,
          googleMaps,
          website,
        },
      };

      // TODO: Implementar chamada à API
      // await updateOficinaConfiguracoes(data);

      // Simular salvamento
      await new Promise((resolve) => setTimeout(resolve, 1500));

      Alert.alert(
        "Sucesso!",
        "Informações da oficina atualizadas com sucesso.",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      console.error("Erro ao salvar:", error);
      Alert.alert("Erro", "Não foi possível salvar as informações.");
    } finally {
      setLoading(false);
    }
  };

  const renderSection = (title, children) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const renderInput = (label, value, onChangeText, options = {}) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={[styles.input, options.multiline && styles.textArea]}
        value={value}
        onChangeText={onChangeText}
        placeholder={options.placeholder || `Digite ${label.toLowerCase()}`}
        placeholderTextColor={COLORS.textSecondary}
        multiline={options.multiline}
        numberOfLines={options.numberOfLines}
        keyboardType={options.keyboardType || "default"}
        autoCapitalize={options.autoCapitalize || "sentences"}
      />
    </View>
  );

  if (loadingData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando informações...</Text>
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
          <Text style={styles.headerTitle}>Informações da Oficina</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Informações Básicas */}
        {renderSection(
          "Informações Básicas",
          <>
            {renderInput("Nome da Oficina", nomeOficina, setNomeOficina)}
            {renderInput("Descrição", descricao, setDescricao, {
              multiline: true,
              numberOfLines: 3,
              placeholder: "Descreva sua oficina e especialidades",
            })}
          </>
        )}

        {/* Endereço */}
        {renderSection(
          "Endereço",
          <>
            {renderInput("Endereço", endereco, setEndereco)}
            {renderInput("Bairro", bairro, setBairro)}
            <View style={styles.row}>
              <View style={styles.flex1}>
                {renderInput("Cidade", cidade, setCidade)}
              </View>
              <View style={styles.flex05}>
                {renderInput("Estado", estado, setEstado, {
                  autoCapitalize: "characters",
                })}
              </View>
            </View>
            {renderInput("CEP", cep, setCep, { keyboardType: "numeric" })}
          </>
        )}

        {/* Contatos */}
        {renderSection(
          "Contatos",
          <>
            {renderInput("Telefone", telefone, setTelefone, {
              keyboardType: "phone-pad",
            })}
            {renderInput("Celular", celular, setCelular, {
              keyboardType: "phone-pad",
            })}
            {renderInput("Email", email, setEmail, {
              keyboardType: "email-address",
              autoCapitalize: "none",
            })}
            {renderInput("WhatsApp", whatsapp, setWhatsapp, {
              keyboardType: "phone-pad",
              placeholder: "5511987654321 (com código do país)",
            })}
          </>
        )}

        {/* Horário de Funcionamento */}
        {renderSection(
          "Horário de Funcionamento",
          <>
            {renderInput("Segunda à Sexta", horarioSemana, setHorarioSemana, {
              placeholder: "Ex: 8h às 18h",
            })}
            {renderInput("Sábado", horarioSabado, setHorarioSabado, {
              placeholder: "Ex: 8h às 12h",
            })}
            {renderInput("Domingo", horarioDomingo, setHorarioDomingo, {
              placeholder: "Ex: Fechado",
            })}
          </>
        )}

        {/* Redes Sociais */}
        {renderSection(
          "Redes Sociais",
          <>
            {renderInput("Instagram", instagram, setInstagram, {
              placeholder: "@suaoficina",
              autoCapitalize: "none",
            })}
            {renderInput("Facebook", facebook, setFacebook, {
              placeholder: "Nome da página no Facebook",
              autoCapitalize: "none",
            })}
            {renderInput("Google Maps", googleMaps, setGoogleMaps, {
              placeholder: "Link do Google Maps",
              autoCapitalize: "none",
            })}
            {renderInput("Website", website, setWebsite, {
              placeholder: "https://seusite.com.br",
              autoCapitalize: "none",
            })}
          </>
        )}

        {/* Save Button */}
        <View style={styles.saveContainer}>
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
                <Ionicons name="save" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.saveButtonText}>Salvar Informações</Text>
              </>
            )}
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
  placeholder: {
    width: 40,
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
    fontSize: 14,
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
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  flex1: {
    flex: 1,
  },
  flex05: {
    flex: 0.5,
  },
  saveContainer: {
    marginTop: 16,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textOnPrimary,
  },
});
