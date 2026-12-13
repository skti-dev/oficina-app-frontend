import { apiCall } from "../api/http";

const PREFIX = "/admin";

export async function getAdminInfo() {
  return await apiCall(`${PREFIX}/`, "GET");
}

export async function getOficinas() {
  return await apiCall(`${PREFIX}/get-oficinas`, "GET");
}

export async function getClientes() {
  return await apiCall(`${PREFIX}/get-clientes`, "GET");
}

export async function desativarUsuario(uid) {
  return await apiCall(`${PREFIX}/usuario/${uid}/desativar`, "PATCH");
}

export async function ativarUsuario(uid) {
  return await apiCall(`${PREFIX}/usuario/${uid}/ativar`, "PATCH");
}

export async function excluirUsuario(uid) {
  return await apiCall(`${PREFIX}/usuario/${uid}`, "DELETE");
}

export async function resetarSenhaUsuario(uid) {
  return await apiCall(`${PREFIX}/${uid}/resetar-flag-senha`, "POST");
}
