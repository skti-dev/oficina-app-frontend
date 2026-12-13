import { apiCall } from "../api/http";

const PREFIX = "/oficina";

export async function getOficinaInfo() {
  return await apiCall(`${PREFIX}/`, "GET");
}

export async function cadastrarOficina({ nome, email, senha }) {
  return await apiCall(`${PREFIX}/cadastrar`, "POST", { nome, email, senha });
}

export async function extrairPdf({ file }) {
  const formData = new FormData();
  formData.append("file", {
    uri: file.uri,
    name: file.name,
    type: "application/pdf",
  });

  return await apiCall(`${PREFIX}/orcamento/extrair-pdf`, "POST", formData);
}

export async function criarPedido({
  orcamento,
  usarEmail,
  emailCliente,
  nomeCliente,
}) {
  return await apiCall(`${PREFIX}/criar-pedido`, "POST", {
    orcamento,
    usarEmail,
    emailCliente: usarEmail && emailCliente ? emailCliente : null,
    nomeCliente,
  });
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

export async function statusOpcoes() {
  return await apiCall(`${PREFIX}/status-opcoes`, "GET");
}

export async function atualizarStatusPedido(pedidoId, novoStatus, observacoes) {
  return await apiCall(
    `${PREFIX}/pedido/${pedidoId}/atualizar-status`,
    "POST",
    {
      status: novoStatus,
      observacoes: observacoes || null,
    }
  );
}

export async function resetFlagSenhaOficina() {
  return await apiCall(`${PREFIX}/resetar-flag-senha`, "POST");
}
