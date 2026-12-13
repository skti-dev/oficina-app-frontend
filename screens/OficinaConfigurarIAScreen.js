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
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";

export default function OficinaConfigurarIAScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Estados dos dados da IA
  const [nomeOficina, setNomeOficina] = useState("");
  const [descricaoOficina, setDescricaoOficina] = useState("");
  const [servicosPrincipais, setServicosPrincipais] = useState("");
  const [especialidades, setEspecialidades] = useState("");
  const [tempoExperiencia, setTempoExperiencia] = useState("");
  const [certificacoes, setCertificacoes] = useState("");
  const [metodosTrabalho, setMetodosTrabalho] = useState("");
  const [garantias, setGarantias] = useState("");
  const [politicaAtendimento, setPoliticaAtendimento] = useState("");
  const [informacoesAdicionais, setInformacoesAdicionais] = useState("");

  useEffect(() => {
    loadIAConfiguration();
  }, []);

  const loadIAConfiguration = async () => {
    try {
      setLoading(true);
      // TODO: Implementar carregamento dos dados da IA
      console.log("Carregando configuração da IA...");
    } catch (error) {
      console.error("Erro ao carregar configuração da IA:", error);
      Alert.alert("Erro", "Não foi possível carregar as configurações da IA.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (setter) => (value) => {
    setter(value);
    setHasChanges(true);
  };

  const validateForm = () => {
    if (!nomeOficina.trim()) {
      Alert.alert("Erro", "Nome da oficina é obrigatório.");
      return false;
    }
    if (!descricaoOficina.trim()) {
      Alert.alert("Erro", "Descrição da oficina é obrigatória.");
      return false;
    }
    if (!servicosPrincipais.trim()) {
      Alert.alert("Erro", "Serviços principais são obrigatórios.");
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      setSaving(true);

      const iaData = {
        nomeOficina: nomeOficina.trim(),
        descricaoOficina: descricaoOficina.trim(),
        servicosPrincipais: servicosPrincipais.trim(),
        especialidades: especialidades.trim(),
        tempoExperiencia: tempoExperiencia.trim(),
        certificacoes: certificacoes.trim(),
        metodosTrabalho: metodosTrabalho.trim(),
        garantias: garantias.trim(),
        politicaAtendimento: politicaAtendimento.trim(),
        informacoesAdicionais: informacoesAdicionais.trim(),
      };

      // TODO: Implementar salvamento da configuração da IA
      console.log("Salvando configuração da IA:", iaData);

      setHasChanges(false);
      Alert.alert("Sucesso", "Configurações da IA salvas com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar configuração da IA:", error);
      Alert.alert("Erro", "Não foi possível salvar as configurações da IA.");
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateExample = () => {
    Alert.alert(
      "Exemplo de Base de Conhecimento",
      "A IA utilizará essas informações para responder perguntas sobre sua oficina de forma personalizada e precisa.",
      [{ text: "Entendi", style: "default" }]
    );
  };

  const handleTestIA = () => {
    Alert.alert(
      "Testar IA",
      "Esta funcionalidade permitirá testar como a IA responde com base nas informações fornecidas.",
      [{ text: "Em breve", style: "default" }]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Carregando configurações...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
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
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Base de Conhecimento IA</Text>
            <Text style={styles.headerSubtitle}>
              Configure as informações para a IA
            </Text>
          </View>
          <TouchableOpacity
            style={styles.helpButton}
            onPress={handleGenerateExample}
            activeOpacity={0.8}
          >
            <Ionicons name="help-circle" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Informações Básicas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Básicas</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nome da Oficina *</Text>
              <TextInput
                style={styles.input}
                value={nomeOficina}
                onChangeText={handleInputChange(setNomeOficina)}
                placeholder="AutoPrime Funilaria e Pintura"
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Descrição da Oficina *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={descricaoOficina}
                onChangeText={handleInputChange(setDescricaoOficina)}
                placeholder="Somos uma oficina especializada em funilaria e pintura automotiva com mais de 10 anos de experiência..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Serviços */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Serviços e Especialidades</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Serviços Principais *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={servicosPrincipais}
                onChangeText={handleInputChange(setServicosPrincipais)}
                placeholder="Funilaria, pintura automotiva, reparo de carroceria, troca de para-choque..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Especialidades</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={especialidades}
                onChangeText={handleInputChange(setEspecialidades)}
                placeholder="Pintura de carros importados, restauração de veículos clássicos..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={2}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Experiência e Qualificações */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experiência e Qualificações</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Tempo de Experiência</Text>
              <TextInput
                style={styles.input}
                value={tempoExperiencia}
                onChangeText={handleInputChange(setTempoExperiencia)}
                placeholder="15 anos no mercado automotivo"
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Certificações</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={certificacoes}
                onChangeText={handleInputChange(setCertificacoes)}
                placeholder="Certificado PPG, Curso de pintura automotiva Spies Hecker..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={2}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Métodos e Políticas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Métodos e Políticas</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Métodos de Trabalho</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={metodosTrabalho}
                onChangeText={handleInputChange(setMetodosTrabalho)}
                placeholder="Utilizamos técnicas modernas de repintura, cabine de pintura com filtros..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Garantias Oferecidas</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={garantias}
                onChangeText={handleInputChange(setGarantias)}
                placeholder="6 meses de garantia na pintura, 3 meses nos serviços de funilaria..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={2}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Política de Atendimento</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={politicaAtendimento}
                onChangeText={handleInputChange(setPoliticaAtendimento)}
                placeholder="Atendimento personalizado, orçamento gratuito, acompanhamento do processo..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Informações Adicionais */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Adicionais</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Outras Informações</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={informacoesAdicionais}
                onChangeText={handleInputChange(setInformacoesAdicionais)}
                placeholder="Trabalhamos com seguradoras, parcelamento em cartão, carro reserva..."
                placeholderTextColor={COLORS.textSecondary}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Ações */}
          <View style={styles.actionsSection}>
            <TouchableOpacity
              style={styles.testButton}
              onPress={handleTestIA}
              activeOpacity={0.8}
            >
              <Ionicons
                name="chatbubble-ellipses"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.testButtonText}>Testar IA</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Footer */}
        {hasChanges && (
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.saveButton, saving && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={saving}
              activeOpacity={0.8}
            >
              {saving ? (
                <ActivityIndicator color={COLORS.textOnPrimary} size="small" />
              ) : (
                <>
                  <Ionicons
                    name="save"
                    size={20}
                    color={COLORS.textOnPrimary}
                  />
                  <Text style={styles.saveButtonText}>
                    Salvar Configurações
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  helpButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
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
  actionsSection: {
    marginTop: 20,
    marginBottom: 40,
  },
  testButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 12,
  },
  testButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 12,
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
