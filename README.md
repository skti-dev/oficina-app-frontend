# Oficina App (app mobile)

App mobile para gestão de oficina mecânica: a oficina cria orçamentos e pedidos, o cliente acompanha e avalia, e um administrador cadastra as oficinas. A marca usada nas telas, AutoPrime, é fictícia.

![Expo 53](https://img.shields.io/badge/Expo-53-000020?logo=expo)
![React Native 0.79](https://img.shields.io/badge/React_Native-0.79-61dafb?logo=react&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-11-ffca28?logo=firebase&logoColor=black)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)

[Ver outros projetos no hub](https://skti-dev.github.io/portfolio-vue-3/)

## Sobre

Frontend em React Native (Expo) do Oficina App. Depende da API em [oficina-app-backend](https://github.com/skti-dev/oficina-app-backend) e de um projeto Firebase próprio (Authentication e Firestore), então não abre sem configuração.

| Facilidade de uso | Status |
|---|---|
| Código pra estudo | Em andamento |

## Funcionalidades

- Login com Firebase Authentication e três perfis: administrador, oficina e cliente.
- **Administrador:** cadastra oficinas, lista oficinas e clientes, ativa, desativa ou remove usuários.
- **Oficina:** cria orçamento em etapas, preenchendo à mão ou extraindo os dados de um PDF; envia o orçamento por e-mail ao cliente (que recebe acesso com senha provisória).
- **Oficina:** lista pedidos com busca e paginação e atualiza o status (pendente, em andamento, concluído, cancelado).
- **Cliente:** vê os próprios pedidos e o andamento, e avalia o serviço de 1 a 5.
- Troca de senha obrigatória no primeiro acesso.
- Telas de configuração da oficina (informações, serviços e base de conhecimento para IA) ainda só na interface, sem salvar.

## Como usar

### Rodar localmente

Requisitos: [Node.js](https://nodejs.org/) 18+, npm, o app Expo Go ou um emulador Android/iOS, e o [backend](https://github.com/skti-dev/oficina-app-backend) rodando.

```bash
git clone https://github.com/skti-dev/oficina-app-frontend.git
cd oficina-app-frontend
npm install
cp .env.example .env
npx expo start
```

Leia o QR code com o Expo Go ou abra no emulador.

| Comando | O que faz |
|---|---|
| `npm start` | Servidor do Expo (`expo start`) |
| `npm run android` | Abre no emulador Android |
| `npm run ios` | Abre no simulador iOS |
| `npm run web` | Versão web |
| `npx expo start --tunnel` | Expõe o app para um aparelho em outra rede |
| `npx expo start --clear` | Limpa o cache do Metro |

## Configuração

```bash
cp .env.example .env
```

| Variável | Obrigatória | Para que serve |
|---|---|---|
| `BACKEND_ENDPOINT_DEV` | Sim | URL da API em desenvolvimento (ex.: `http://<ip-da-máquina>:8000`) |
| `BACKEND_ENDPOINT_PROD` | Não | URL da API em produção |
| `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID` | Sim | Config do app web do seu projeto Firebase |
| `FIREBASE_MEASUREMENT_ID` | Não | Analytics do Firebase |

As variáveis são lidas pelo `react-native-dotenv` (`import ... from "@env"`). Depois de mudar o `.env`, reinicie com `npx expo start --clear`.

Em desenvolvimento o Firebase às vezes recusa o token logo após o login ("token used too early"); o app espera alguns segundos antes de algumas chamadas para contornar isso.

## Stack

- [Expo](https://expo.dev/) 53 e React Native 0.79 (React 19)
- React Navigation e React Native Paper
- Firebase (Authentication e Firestore)
- react-native-dotenv

## Estrutura

```
screens/      # telas por perfil (Admin*, Oficina*, Cliente*) e login
components/   # tabelas, modais e etapas do orçamento
hooks/        # pedidos, status, orçamento em etapas
services/     # chamadas à API por perfil
api/http.js   # cliente HTTP com o token do Firebase
libs/         # inicialização do Firebase
contexts/     # usuário logado
```

## Créditos e avisos

- AutoPrime é uma marca fictícia criada para este projeto; qualquer semelhança com empresas reais é coincidência.

## Licença

Código sob a licença MIT. Veja [`LICENSE`](LICENSE).

---

Feito por [Augusto Seabra](https://github.com/skti-dev) · parte do [hub de projetos](https://skti-dev.github.io/portfolio-vue-3/)
