import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { meusEstilos } from './components/styles';

export default function App() {
  const [nome, setNome] = useState('');
  const [comida, setComida] = useState('hamburguer');
  const [recado, setRecado] = useState('');
  
 
  const [pedidoPronto, setPedidoPronto] = useState(null);

  
  function apertarBotao() {
    setPedidoPronto({
      quem: nome,
      oQue: comida,
      detalhe: recado
    });
  }

  function trocarFoto() {
    if (comida === 'hamburguer') {
      return require('./assets/images/hamburguer.png');
    } else if (comida === 'pizza') {
      return require('./assets/images/pizza.png');
    } else {
      return require('./assets/images/batata.png');
    }
  }

  return (
    <ScrollView contentContainerStyle={meusEstilos.fundo}>
      
      <Text style={meusEstilos.nomeDoApp}>desafio 3 </Text>
      <Text style={meusEstilos.nomeDoApp}> vinicius silva e vinicius gabriel</Text>
          <TextInput
            style={meusEstilos.caixaDeTexto}
            placeholder="Digite seu nome"
            onChangeText={(v) => setNome(v)}
          />
      <Text style={meusEstilos.textoNormal}>Escolha seu lanche:</Text>
      
      <View style={meusEstilos.bordaDoPicker}>
              <Picker
                selectedValue={comida}
                onValueChange={(item) => setComida(item)}
              >
                <Picker.Item label="Hambúrguer" value="hamburguer" />
                <Picker.Item label="Pizza" value="pizza" />
                <Picker.Item label="Batata Frita" value="batata" />
              </Picker>
      </View>

      <Image 
        source={trocarFoto()} 
        style={meusEstilos.fotoDoLanche} 
      />

      <TextInput
            style={meusEstilos.caixaGrande}
            placeholder="Observações (ex: sem cebola)"
            multiline={true}
            onChangeText={(v) => setRecado(v)}
      />

      <TouchableOpacity style={meusEstilos.botaoDePedir} onPress={apertarBotao}>
          <Text style={meusEstilos.textoDoBotao}>Fazer Pedido</Text>
      </TouchableOpacity>

      
      {pedidoPronto && (
            <View style={meusEstilos.resultadoFinal}>
              <Text style={meusEstilos.letrasDoResultado}>Pedido de: {pedidoPronto.quem}</Text>
              <Text style={meusEstilos.letrasDoResultado}>Lanche: {pedidoPronto.oQue}</Text>
              <Text style={meusEstilos.letrasDoResultado}>Observação: {pedidoPronto.detalhe}</Text>
            </View>
      )}

    </ScrollView>
  );
}