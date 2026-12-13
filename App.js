import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, ActivityIndicator, Text } from "react-native";
import { UserProvider, useUser } from "./contexts/UserContext";
import { COLORS } from "./constants/colors";
import LoginScreen from "./screens/LoginScreen";
import ClienteCadastroScreen from "./screens/ClienteCadastroScreen";
import ClienteHomeScreen from "./screens/ClienteHomeScreen";
import ClienteListarPedidosScreen from "./screens/ClienteListarPedidosScreen";
import OficinaHomeScreen from "./screens/OficinaHomeScreen";
import OficinaCriarOrcamentoScreen from "./screens/OficinaCriarOrcamentoScreen";
import OficinaListarPedidosScreen from "./screens/OficinaListarPedidosScreen";
import AdminHomeScreen from "./screens/AdminHomeScreen";
import AdminCadastrarOficinaScreen from "./screens/AdminCadastrarOficinaScreen";
import AdminVerOficinasScreen from "./screens/AdminVerOficinasScreen";
import AdminVerClientesScreen from "./screens/AdminVerClientesScreen";
import ClienteRedefinirSenha from "./screens/ClienteRedefinirSenha";
import OficinaRedefinirSenha from "./screens/OficinaRedefinirSenha";
import OficinaConfiguracaoScreen from "./screens/OficinaConfiguracaoScreen";
import OficinaConfigurarInfoScreen from "./screens/OficinaConfigurarInfoScreen";
import OficinaConfigurarServicosScreen from "./screens/OficinaConfigurarServicosScreen";
import OficinaConfigurarIAScreen from "./screens/OficinaConfigurarIAScreen";
import LandingScreen from "./screens/LandingScreen";

const Stack = createNativeStackNavigator();

function AuthNavigator() {
  const { user, authChecked, loadingUser } = useUser();

  if (!authChecked || (authChecked && user && loadingUser)) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: COLORS.background,
        }}
      >
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ color: COLORS.textSecondary }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator
      initialRouteName={(user && getInitialRoute(user)) || "Landing"}
    >
      <Stack.Screen
        name="Landing"
        component={LandingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ClienteHome"
        component={ClienteHomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ClienteRedefinirSenha"
        component={ClienteRedefinirSenha}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ClienteCadastro"
        component={ClienteCadastroScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ClienteListarPedidos"
        component={ClienteListarPedidosScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaHome"
        component={OficinaHomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaRedefinirSenha"
        component={OficinaRedefinirSenha}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaCriarOrcamento"
        component={OficinaCriarOrcamentoScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaListarPedidos"
        component={OficinaListarPedidosScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AdminHome"
        component={AdminHomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AdminCadastrarOficina"
        component={AdminCadastrarOficinaScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AdminVerOficinas"
        component={AdminVerOficinasScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AdminVerClientes"
        component={AdminVerClientesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaConfiguracao"
        component={OficinaConfiguracaoScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaConfigurarInfo"
        component={OficinaConfigurarInfoScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaConfigurarServicos"
        component={OficinaConfigurarServicosScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OficinaConfigurarIA"
        component={OficinaConfigurarIAScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

function getInitialRoute(user) {
  if (user.tipo === "cliente") return "ClienteHome";
  if (user.tipo === "oficina") return "OficinaHome";
  if (user.tipo === "admin") return "AdminHome";
  return "Login";
}

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <AuthNavigator />
      </NavigationContainer>
    </UserProvider>
  );
}
