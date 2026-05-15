import { StyleSheet } from 'react-native';

export const meusEstilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#519c5e', 
    padding: 20,
    alignItems: 'center',
  },
  nomeDoApp: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 40,
    marginBottom: 20,
  },
  caixaDeTexto: {
    backgroundColor: '#fff',
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  textoNormal: {
    fontSize: 18,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  bordaDoPicker: {
    backgroundColor: '#fff',
    width: '100%',
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 20,
  },
  fotoDoLanche: {
    width: 150,
    height: 150,
    marginVertical: 10,
    resizeMode: 'contain',
  },
  caixaGrande: {
    backgroundColor: '#fff',
    width: '100%',
    height: 80,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  botaoDePedir: {
    backgroundColor: '#4caf50',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  textoDoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultadoFinal: {
    marginTop: 20,
    alignItems: 'center',
  },
  letrasDoResultado: {
    fontSize: 16,
    color: '#333',
  }
});