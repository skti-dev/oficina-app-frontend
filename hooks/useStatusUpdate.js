import { useState, useEffect } from "react";
import { Alert } from "react-native";

export default function useStatusUpdate({
  visible,
  initialStatus,
  statusOpcoesPromise,
  onStatusUpdate,
}) {
  const [statusOpcoes, setStatusOpcoes] = useState([]);
  const [novoStatus, setNovoStatus] = useState(initialStatus || "");
  const [observacao, setObservacao] = useState("");
  const [loading, setLoading] = useState(false);

  const loadStatusOpcoes = async () => {
    try {
      if (loading) return;
      setStatusOpcoes([]);
      setLoading(true);

      if (process.env.NODE_ENV === "development") {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      const response = await statusOpcoesPromise();

      if (!response?.opcoes?.length) {
        throw new Error("Opções de status não encontradas");
      }

      setStatusOpcoes(response.opcoes);
    } catch (error) {
      console.error("Erro ao carregar opções de status:", error);
      Alert.alert("Erro", "Não foi possível carregar as opções de status.");
      setStatusOpcoes([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (pedidoId) => {
    try {
      setLoading(true);

      if (process.env.NODE_ENV === "development") {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      await onStatusUpdate(pedidoId, novoStatus, observacao);
      Alert.alert("Sucesso", "Status atualizado com sucesso!");
      return true;
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      Alert.alert("Erro", "Falha ao atualizar status.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setNovoStatus(initialStatus || "");
    setObservacao("");
  };

  useEffect(() => {
    if (visible) {
      setNovoStatus(initialStatus || "");
      loadStatusOpcoes();
    }
  }, [visible, initialStatus]);

  return {
    statusOpcoes,
    novoStatus,
    setNovoStatus,
    observacao,
    setObservacao,
    loading,
    updateStatus,
    resetForm,
  };
}
