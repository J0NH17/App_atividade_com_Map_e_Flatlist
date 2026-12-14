import { ScrollView, StyleSheet, Text } from 'react-native';

import Footer from '@/components/empresa/Footer';
import Header from '@/components/empresa/Header';
import Service from '@/components/empresa/Service';
import Suporte from '@/components/empresa/SuporteTecnico';

const servicos = [
  {
    id: 1,
    titulo: "Desvolvimento de Sistemas",
    descricao: "Sistemas personalizados para empresas.",
    preco: 1500,
  },
  {
    id: 2,
    titulo: "Suporte Técnico",
    descricao: "Manutenção e configuração de computadores.",
    preco: 250,
  },
  {
    id: 3,
    titulo: "Consultoria de TI",
    descricao: "Orientação tecnológica para negócios.",
    preco: 350,
  },
  {
    id: 4,
    titulo: "Web Designer",
    descricao: "Centralizar Divs",
    preco: 15000,
  },
];

export default function HomeScreen() {
  
  return (
    <ScrollView style={styles.container}>
      <Header 
        nome='coisas'
        slogan='pra vender'
      />
      <Text style={styles.secao}>
        Nossos Serviços
      </Text>

      {servicos.map((servico) => (
        <Service
          key={servico.id}
          titulo={servico.titulo}
          descricao={servico.descricao}
          preco={servico.preco}
        />
      ))}

      <Suporte />
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20
  },
  conteudo: {
    padding: 20,
  },
  secao: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 28,
  },
});