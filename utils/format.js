export const formatMoney = (value) => {
  if (value === null || value === undefined) {
    return "R$ 0,00";
  }

  value = parseFloat(value);
  if (isNaN(value)) {
    return "R$ 0,00";
  }

  return `R$ ${value.toFixed(2).replace(".", ",")}`;
};

export const formatTimestamp = (timestamp, removeTime) => {
  if (!timestamp) {
    return "N/A";
  }

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) {
    return "N/A";
  }

  if (removeTime) {
    return date.toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  }

  return date.toLocaleDateString("pt-BR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatPrevisaoEntrega = (data) => {
  try {
    if (!data) return "";
    if (data instanceof Date) {
      return data.toISOString();
    }
    const date = new Date(data);
    if (isNaN(date.getTime())) {
      throw new Error("Data inválida");
    }
    return date.toISOString();
  } catch (error) {
    console.error("Erro ao formatar data:", error);
    return "";
  }
};
