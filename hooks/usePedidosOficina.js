import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  listarPedidos,
  atualizarStatusPedido,
  statusOpcoes,
} from "../services/oficinaService";

export default function usePedidosOficina() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [inputSearch, setInputSearch] = useState("");
  const [sortBy, setSortBy] = useState("criado_em");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const [cursors, setCursors] = useState([null]);

  const carregarPedidos = async ({
    busca = search,
    sort_by = sortBy,
    order = sortOrder,
    pagina = page,
  } = {}) => {
    try {
      setLoading(true);

      if (process.env.NODE_ENV === "development") {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      const lastDocId = cursors[pagina - 1];
      const resposta = await listarPedidos({
        search: busca,
        last_doc_id: lastDocId,
        sort_by,
        order,
      });

      setPedidos(resposta.pedidos);
      setPage(pagina);

      if (resposta.next_cursor && cursors[pagina] !== resposta.next_cursor) {
        setCursors((prev) => {
          const novos = [...prev];
          novos[pagina] = resposta.next_cursor;
          return novos;
        });
      }
    } catch (err) {
      console.error("Erro ao carregar pedidos:", err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setSearch("");
      setInputSearch("");
      carregarPedidos({ busca: "" });
    }, [])
  );

  const handleBuscar = () => {
    setSearch(inputSearch);
    setCursors([null]);
    setPage(1);
    carregarPedidos({ busca: inputSearch });
  };

  const handleSort = (campo) => {
    const novoOrder = sortBy === campo && sortOrder === "asc" ? "desc" : "asc";
    setSortBy(campo);
    setSortOrder(novoOrder);
    setCursors([null]);
    setPage(1);
    carregarPedidos({
      busca: search,
      sort_by: campo,
      order: novoOrder,
    });
  };

  const loadNextPage = (pagina) => {
    if (pagina > cursors.length) return;
    carregarPedidos({
      busca: search,
      sort_by: sortBy,
      order: sortOrder,
      pagina,
    });
  };

  const atualizarStatus = async (pedidoId, novoStatus, observacoes) => {
    try {
      await atualizarStatusPedido(pedidoId, novoStatus, observacoes);
      await carregarPedidos({
        busca: search,
        sort_by: sortBy,
        order: sortOrder,
        pagina: page,
      });
    } catch (err) {
      console.error("Erro ao atualizar status do pedido:", err);
    }
  };

  const statusOpcoesPromise = useCallback(async () => {
    try {
      const opcoes = await statusOpcoes();
      return opcoes;
    } catch (err) {
      console.error("Erro ao carregar opções de status:", err);
      return [];
    }
  }, []);

  return {
    pedidos,
    loading,
    inputSearch,
    setInputSearch,
    sortBy,
    sortOrder,
    page,
    cursors,
    handleBuscar,
    handleSort,
    loadNextPage,
    atualizarStatus,
    statusOpcoesPromise,
  };
}
