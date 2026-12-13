import { useState, useEffect } from "react";
import { Alert } from "react-native";

export const useOficinaInfo = () => {
  const [loading, setLoading] = useState(true);
  const [oficinaInfo, setOficinaInfo] = useState(null);
  const [error, setError] = useState(null);

  const loadOficinaInfo = async () => {
    try {
      setLoading(true);
      setError(null);

      // TODO: Implementar chamada à API real
      // const response = await fetch('/api/oficina/info');
      // const data = await response.json();

      // Simulação de delay da API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Dados mockados para desenvolvimento
      const mockOficinaInfo = {
        id: 1,
        nome: "AutoPrime Funilaria e Pintura",
        cnpj: "12.345.678/0001-90",
        telefone: "(11) 99999-9999",
        whatsapp: "(11) 99999-9999",
        email: "contato@autoprime.example",
        website: "https://autoprime.example",
        endereco: {
          rua: "Rua das Oficinas, 123",
          numero: "123",
          complemento: "Galpão A",
          bairro: "Centro",
          cidade: "São Paulo",
          estado: "SP",
          cep: "01234-567",
        },
        horarios: {
          segunda: "8:00 - 18:00",
          terca: "8:00 - 18:00",
          quarta: "8:00 - 18:00",
          quinta: "8:00 - 18:00",
          sexta: "8:00 - 18:00",
          sabado: "8:00 - 12:00",
          domingo: "Fechado",
          observacoes: "Atendimento mediante agendamento aos sábados",
        },
        redesSociais: {
          instagram: {
            url: "https://instagram.com/autoprime.exemplo",
            usuario: "@autoprime.exemplo",
            ativo: true,
          },
          facebook: {
            url: "https://facebook.com/autoprime.exemplo",
            usuario: "AutoPrime Funilaria",
            ativo: true,
          },
          youtube: {
            url: "https://youtube.com/autoprime.exemplo",
            usuario: "AutoPrime",
            ativo: false,
          },
          googleMaps: {
            url: "https://maps.google.com/?q=AutoPrime+Funilaria",
            coordenadas: "-23.550520,-46.633308",
            ativo: true,
          },
        },
        servicos: [
          {
            id: 1,
            titulo: "Funilaria Completa",
            descricao:
              "Reparos em lataria, solda e recuperação de estrutura com garantia",
            icone: "build",
            categoria: "Funilaria",
            destaque: true,
            precoMinimo: 200,
            precoMaximo: 1500,
            tempoEstimado: "2-5 dias",
          },
          {
            id: 2,
            titulo: "Pintura Automotiva",
            descricao:
              "Pintura completa e retoque com tintas de alta qualidade",
            icone: "color-palette",
            categoria: "Pintura",
            destaque: true,
            precoMinimo: 800,
            precoMaximo: 3000,
            tempoEstimado: "3-7 dias",
          },
          {
            id: 3,
            titulo: "Manutenção Preventiva",
            descricao: "Revisões, trocas de óleo e manutenção geral do veículo",
            icone: "settings",
            categoria: "Manutenção",
            destaque: false,
            precoMinimo: 80,
            precoMaximo: 300,
            tempoEstimado: "2-4 horas",
          },
          {
            id: 4,
            titulo: "Diagnóstico Gratuito",
            descricao:
              "Avaliação completa do veículo e orçamento sem compromisso",
            icone: "search",
            categoria: "Diagnóstico",
            destaque: false,
            precoMinimo: 0,
            precoMaximo: 0,
            tempoEstimado: "30 min",
          },
          {
            id: 5,
            titulo: "Restauração",
            descricao: "Restauração completa de veículos clássicos e antigos",
            icone: "car-sport",
            categoria: "Restauração",
            destaque: false,
            precoMinimo: 5000,
            precoMaximo: 25000,
            tempoEstimado: "1-6 meses",
          },
          {
            id: 6,
            titulo: "Polimento",
            descricao: "Polimento técnico e cristalização da pintura",
            icone: "diamond",
            categoria: "Estética",
            destaque: false,
            precoMinimo: 150,
            precoMaximo: 400,
            tempoEstimado: "4-8 horas",
          },
        ],
        sobre: {
          texto:
            "Há mais de 15 anos no mercado automotivo, a AutoPrime é referência em funilaria e pintura na região. Nossa equipe especializada oferece serviços de qualidade com garantia e preços justos.",
          missao:
            "Oferecer serviços automotivos de excelência, sempre priorizando a satisfação do cliente.",
          visao:
            "Ser a oficina de referência em funilaria e pintura, reconhecida pela qualidade e confiabilidade.",
          valores: [
            "Qualidade",
            "Transparência",
            "Pontualidade",
            "Preço justo",
          ],
        },
        certificacoes: [
          "Certificado PPG",
          "Curso Spies Hecker",
          "Treinamento Sikkens",
        ],
        garantias: {
          pintura: "6 meses",
          funilaria: "3 meses",
          servicos: "30 dias",
        },
        formasPagamento: [
          "Dinheiro",
          "PIX",
          "Cartão de débito",
          "Cartão de crédito (até 12x)",
          "Boleto bancário",
        ],
        seguradoras: [
          "Porto Seguro",
          "Bradesco Seguros",
          "SulAmérica",
          "Azul Seguros",
        ],
      };

      setOficinaInfo(mockOficinaInfo);
    } catch (err) {
      console.error("Erro ao carregar informações da oficina:", err);
      setError(err.message || "Erro ao carregar informações");
      Alert.alert(
        "Erro",
        "Não foi possível carregar as informações da oficina."
      );
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    loadOficinaInfo();
  };

  useEffect(() => {
    loadOficinaInfo();
  }, []);

  return {
    loading,
    oficinaInfo,
    error,
    refetch,
  };
};

// Utilitários para formatação
export const formatEndereco = (endereco) => {
  if (!endereco) return "";

  const { rua, numero, bairro, cidade, estado } = endereco;
  let enderecoFormatado = "";

  if (rua) enderecoFormatado += rua;
  if (numero) enderecoFormatado += `, ${numero}`;
  if (bairro) enderecoFormatado += ` - ${bairro}`;
  if (cidade && estado) enderecoFormatado += `, ${cidade}/${estado}`;

  return enderecoFormatado;
};

export const formatTelefone = (telefone) => {
  if (!telefone) return "";

  // Remove todos os caracteres não numéricos
  const digits = telefone.replace(/\D/g, "");

  // Formata conforme o padrão brasileiro
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  } else if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return telefone;
};

export const formatPrecoRange = (precoMinimo, precoMaximo) => {
  if (precoMinimo === 0 && precoMaximo === 0) {
    return "Gratuito";
  }

  if (precoMinimo === precoMaximo) {
    return `R$ ${precoMinimo.toFixed(2).replace(".", ",")}`;
  }

  return `R$ ${precoMinimo.toFixed(2).replace(".", ",")} - ${precoMaximo
    .toFixed(2)
    .replace(".", ",")}`;
};

export const formatHorarios = (horarios) => {
  if (!horarios) return [];

  const diasSemana = [
    { key: "segunda", label: "Segunda-feira" },
    { key: "terca", label: "Terça-feira" },
    { key: "quarta", label: "Quarta-feira" },
    { key: "quinta", label: "Quinta-feira" },
    { key: "sexta", label: "Sexta-feira" },
    { key: "sabado", label: "Sábado" },
    { key: "domingo", label: "Domingo" },
  ];

  return diasSemana.map((dia) => ({
    dia: dia.label,
    horario: horarios[dia.key] || "Fechado",
  }));
};
