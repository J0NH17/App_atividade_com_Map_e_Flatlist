
import type { Produto } from "@/data/produtos";
import { StyleSheet, Text, View } from "react-native";

type CardProdutoProps ={produto : Produto;}

export default function CardProduto({produto} :CardProdutoProps){

    const disponivel = produto.estoque > 0;
    
    return(

        <View style ={ styles.card} >
            <Text style ={ styles.nome} >
                {produto.nome}
            </Text>
            <Text style ={ styles.categoria} >
                {produto.categoria}
            </Text>
            <Text style ={ styles.preco} >
                {produto.preco.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
            </Text>
            <Text style ={ styles.estoque} >
                {produto.estoque}
            </Text>
            <Text style ={[styles.situacao,{
                color: disponivel?'#15803D':'#9b0e0e'
            }]}>
                {disponivel ? "Produto disponivel.": "Produto Indisponivel."}

            </Text>

        </View>
     );
}
// Estilos do componente.
const styles = StyleSheet.create({
    card: {
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 14,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    nome: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#0F172A",
        marginBottom: 6,
    },
    categoria: {
        fontSize: 14,
        color: "#64748B",
        marginBottom: 12,
    },
 
    preco: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#1D4ED8",
        marginBottom: 10,
    },
    estoque: {
        fontSize: 14,
        color: "#475569",
        marginBottom: 8,
    },
    situacao: {
        fontSize: 14,
        fontWeight: "bold",
    },
});
 
 