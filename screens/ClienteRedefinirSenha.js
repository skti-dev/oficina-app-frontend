import PropTypes from "prop-types";
import RedefinirSenha from "../components/RedefinirSenha";

ClienteRedefinirSenha.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function ClienteRedefinirSenha({ navigation }) {
  return (
    <RedefinirSenha
      navigation={navigation}
      sendTo="ClienteHome"
      origin="cliente"
    />
  );
}
