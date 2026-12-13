import { apiCall } from "../api/http";

const PREFIX = "/cliente";

export async function getClienteInfo() {
  return await apiCall(`${PREFIX}/`, "GET");
}

export async function cadastrarCliente({ nome, email }) {
  return await apiCall(`${PREFIX}/cadastrar`, "POST", { nome, email });
}

export async function listarPedidos({
  last_doc_id = null,
  search = "",
  sort_by = "criado_em",
  order = "asc",
}) {
  const queryObject = {
    sort_by: sort_by || "criado_em",
    order: order || "asc",
  };
  if (last_doc_id) {
    queryObject.last_doc_id = last_doc_id;
  }
  if (search) {
    queryObject.search = search;
  }

  const queryString = new URLSearchParams(queryObject).toString();

  return await apiCall(`${PREFIX}/pedidos?${queryString}`, "GET");
}

export async function atualizarStatusPedido(pedidoId, novaAvaliacao, feedback) {
  return await apiCall(
    `${PREFIX}/pedido/${pedidoId}/atualizar-status`,
    "POST",
    {
      avaliacao: novaAvaliacao,
      feedback: feedback || null,
    }
  );
}

export async function resetFlagSenhaCliente() {
  return await apiCall(`${PREFIX}/resetar-flag-senha`, "POST");
}
