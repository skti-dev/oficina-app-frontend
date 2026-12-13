import { useState, useEffect } from "react";
import { Alert } from "react-native";

export default function useAvaliarPedido({
  visible,
  initialAvaliacao,
  initialFeedback,
  onUpdate,
}) {
  const [avaliacaoOpcoes] = useState([1, 2, 3, 4, 5]);
  const [novaAvaliacao, setNovaAvaliacao] = useState(initialAvaliacao || "");
  const [feedback, setFeedback] = useState(initialFeedback || "");
  const [loading, setLoading] = useState(false);

  const updateAvaliacao = async (pedidoId) => {
    try {
      setLoading(true);

      if (process.env.NODE_ENV === "development") {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      await onUpdate(pedidoId, novaAvaliacao, feedback);
      Alert.alert("Sucesso", "Avaliação enviada com sucesso!");
      return true;
    } catch (error) {
      console.error("Erro ao avaliar pedido:", error);
      Alert.alert("Erro", "Falha ao avaliar pedido.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setNovaAvaliacao(initialAvaliacao || "");
    setFeedback(initialFeedback || "");
  };

  useEffect(() => {
    if (visible) {
      setNovaAvaliacao(initialAvaliacao || "");
    }
  }, [visible, initialAvaliacao]);

  return {
    avaliacaoOpcoes,
    novaAvaliacao,
    setNovaAvaliacao,
    feedback,
    setFeedback,
    loading,
    updateAvaliacao,
    resetForm,
  };
}
