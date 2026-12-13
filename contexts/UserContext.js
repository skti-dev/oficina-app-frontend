import React, {
  createContext,
  useEffect,
  useState,
  useMemo,
  useContext,
} from "react";
import { getAdminInfo } from "../services/adminService";
import { getOficinaInfo } from "../services/oficinaService";
import { getClienteInfo } from "../services/clienteService";
import PropTypes from "prop-types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../libs/firebase";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("manterConectado");
      await auth.signOut();
      setUser(null);
    } catch (err) {
      console.error("Erro ao fazer logout:", err);
    }
  };

  const fetchUserByFirebaseUser = async (firebaseUser) => {
    try {
      const { doc, getDoc } = await import("firebase/firestore");
      const { db } = await import("../libs/firebase");

      const docRef = doc(db, "usuarios", firebaseUser.uid);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        const tipo = snap.data().tipo;
        let response;

        if (tipo === "admin") response = await getAdminInfo();
        else if (tipo === "oficina") response = await getOficinaInfo();
        else if (tipo === "cliente") response = await getClienteInfo();

        if (response?.[tipo]) {
          setUser(response[tipo]);
        }
      }
    } catch (err) {
      console.error("Erro ao buscar dados do usuário:", err);
      setUser(null);
    }
  };

  const fetchUserInfo = async (tipo) => {
    try {
      if (!tipo) {
        console.error("Tipo de usuário não fornecido");
        return;
      }

      setLoading(true);

      if (process.env.NODE_ENV === "development") {
        console.log(
          "Ambiente de desenvolvimento detectado. Aguardando 3 segundos..."
        );
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      let response;
      if (tipo === "admin") response = await getAdminInfo();
      else if (tipo === "oficina") response = await getOficinaInfo();
      else if (tipo === "cliente") response = await getClienteInfo();
      else throw new Error("Tipo de usuário inválido");

      setUser(response[tipo]);
    } catch (err) {
      console.error("Erro ao buscar dados do usuário:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Efeito separado para verificar preferência de logout na inicialização
  useEffect(() => {
    const checkLogoutPreference = async () => {
      try {
        const manterConectado = await AsyncStorage.getItem("manterConectado");

        // Se o usuário explicitamente optou por não manter conectado
        if (manterConectado === "false") {
          console.log(
            "Usuário optou por não manter conectado, fazendo logout..."
          );
          await handleLogout();
        }
      } catch (error) {
        console.error("Erro ao verificar preferência de logout:", error);
      }
    };

    checkLogoutPreference();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);

      try {
        if (firebaseUser) {
          await fetchUserByFirebaseUser(firebaseUser);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Erro ao processar autenticação:", error);
        setUser(null);
      } finally {
        setAuthChecked(true);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const contextValue = useMemo(
    () => ({
      user,
      setUser,
      fetchUserInfo,
      loadingUser: loading,
      authChecked,
      logout: handleLogout,
    }),
    [user, loading, authChecked]
  );

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};
UserProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useUser = () => useContext(UserContext);
