import PropTypes from "prop-types";
import RedefinirSenha from "../components/RedefinirSenha";

OficinaRedefinirSenha.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default function OficinaRedefinirSenha({ navigation }) {
  return (
    <RedefinirSenha
      navigation={navigation}
      sendTo="OficinaHome"
      origin="oficina"
    />
  );
}
