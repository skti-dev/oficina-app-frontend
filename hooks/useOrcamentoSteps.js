import { useState, useMemo } from "react";

export default function useOrcamentoSteps() {
  const [step, setStep] = useState(1);
  const [metodo, setMetodo] = useState(null);
  const [dadosOrcamento, setDadosOrcamento] = useState(null);
  const [usarEmail, setUsarEmail] = useState(false);
  const [nomeCliente, setNomeCliente] = useState("");
  const [emailCliente, setEmailCliente] = useState("");

  const hasDadosOrcamento = useMemo(() => {
    return (
      dadosOrcamento &&
      Object.keys(dadosOrcamento).length > 0 &&
      Object.values(dadosOrcamento).some((value) => value !== null)
    );
  }, [dadosOrcamento]);

  const proximoPasso = () => setStep((prev) => prev + 1);
  const passoAnterior = () => setStep((prev) => prev - 1);

  const handleMethodSelection = (selectedMethod) => {
    if (metodo != "" && selectedMethod != metodo) {
      setDadosOrcamento(null);
    }
    setMetodo(selectedMethod);
    proximoPasso();
  };

  return {
    step,
    metodo,
    dadosOrcamento,
    usarEmail,
    emailCliente,
    nomeCliente,
    hasDadosOrcamento,
    setDadosOrcamento,
    setNomeCliente,
    setUsarEmail,
    setEmailCliente,
    proximoPasso,
    passoAnterior,
    handleMethodSelection,
  };
}
