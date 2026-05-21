import React, { useState } from 'react';
import { ScrollView, FlatList, StyleSheet, StatusBar, Dimensions } from 'react-native';
import {
    Provider as PaperProvider,
    Text,
    Appbar,
    Card,
    List,
    Checkbox,
    Divider,
    FAB,
    Snackbar,
} from 'react-native-paper';

const LARGURA = Dimensions.get('window').width;

const tema = {
    "primary": "#545A92",
            "surfaceTint": "#545A92",
            "onPrimary": "#FFFFFF",
            "primaryContainer": "#E0E0FF",
            "onPrimaryContainer": "#3C4279",
            "secondary": "#5C5D72",
            "onSecondary": "#FFFFFF",
            "secondaryContainer": "#E1E0F9",
            "onSecondaryContainer": "#444559",
            "tertiary": "#78536B",
            "onTertiary": "#FFFFFF",
            "tertiaryContainer": "#FFD7EF",
            "onTertiaryContainer": "#5E3C53",
            "error": "#BA1A1A",
            "onError": "#FFFFFF",
            "errorContainer": "#FFDAD6",
            "onErrorContainer": "#93000A",
            "background": "#FBF8FF",
            "onBackground": "#1B1B21",
            "surface": "#FBF8FF",
            "onSurface": "#1B1B21",
            "surfaceVariant": "#E3E1EC",
            "onSurfaceVariant": "#46464F",
            "outline": "#777680",
            "outlineVariant": "#C7C5D0",
            "shadow": "#000000",
            "scrim": "#000000",
            "inverseSurface": "#303036",
            "inverseOnSurface": "#F2EFF7",
            "inversePrimary": "#BDC2FF",
            "primaryFixed": "#E0E0FF",
            "onPrimaryFixed": "#0F154B",
            "primaryFixedDim": "#BDC2FF",
            "onPrimaryFixedVariant": "#3C4279",
            "secondaryFixed": "#E1E0F9",
            "onSecondaryFixed": "#181A2C",
            "secondaryFixedDim": "#C4C4DD",
            "onSecondaryFixedVariant": "#444559",
            "tertiaryFixed": "#FFD7EF",
            "onTertiaryFixed": "#2E1126",
            "tertiaryFixedDim": "#E7B9D5",
            "onTertiaryFixedVariant": "#5E3C53",
            "surfaceDim": "#DBD9E0",
            "surfaceBright": "#FBF8FF",
            "surfaceContainerLowest": "#FFFFFF",
            "surfaceContainerLow": "#F5F2FA",
            "surfaceContainer": "#EFEDF4",
            "surfaceContainerHigh": "#EAE7EF",
            "surfaceContainerHighest": "#E4E1E9"
};

const destaques = [
    {
        id: 1,
        titulo: '✅ Organize seu dia',
        descricao: 'Crie e acompanhe tarefas.',
        cor: tema.primaryContainer,
        texto: tema.onPrimaryContainer,
    },
    {
        id: 2,
        titulo: '🎯 Foque no que importa',
        descricao: 'Priorize e elimine distrações.',
        cor: tema.secondaryContainer,
        texto: tema.onSecondaryContainer,
    },
    {
        id: 3,
        titulo: '📊 Acompanhe tudo',
        descricao: 'Veja o que falta concluir.',
        cor: tema.tertiaryContainer,
        texto: tema.onTertiaryContainer,
    },
    {
        id: 4,
        titulo: '🧭 Planeje seu próximo passo',
        descricao: 'Visualize prioridades e avance com clareza.',
        cor: tema.primaryFixed,
        texto: tema.onPrimaryFixed,
    },
];

const tarefasIniciais = [
    { id: 1, texto: 'Estudar Material Design', feita: false },
    { id: 2, texto: 'Criar projeto no Expo', feita: false },
    { id: 3, texto: 'Exportar tema do M3', feita: true },
    { id: 4, texto: 'Revisar contraste das cores', feita: false },
    { id: 5, texto: 'Testar o layout no celular', feita: true },
];

export default function App() {
    const [tarefas, setTarefas] = useState(tarefasIniciais);
    const [snackVisible, setSnack] = useState(false);
    const [snackMsg, setSnackMsg] = useState('');

    function mostrarFeedback(msg) {
        setSnackMsg(msg);
        setSnack(true);
    }

    function alternarTarefa(id) {
        const tarefa = tarefas.find((item) => item.id === id);

        if (!tarefa) {
            return;
        }

        setTarefas(
            tarefas.map((item) =>
                item.id === id ? { ...item, feita: !item.feita } : item
            )
        );

        mostrarFeedback(tarefa.feita ? 'Tarefa reaberta!' : 'Tarefa concluída! ✅');
    }

    return (
        <PaperProvider theme={tema}>
            <StatusBar backgroundColor={tema.primary} barStyle='light-content' />

            <Appbar.Header style={estilos.appBar} elevated>
                <Appbar.Action
                    icon='menu'
                    color={tema.onPrimary}
                    onPress={() => mostrarFeedback('Menu aberto')}
                    accessibilityLabel='Abrir menu de navegação'
                />
                <Appbar.Content title='Lista de Tarefas' titleStyle={estilos.appBarTitulo} />
            </Appbar.Header>

            <ScrollView
                style={estilos.scroll}
                contentContainerStyle={estilos.scrollConteudo}
                showsVerticalScrollIndicator={false}
            >
                <FlatList
                    data={destaques}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={estilos.carousel}
                    renderItem={({ item }) => (
                        <Card
                            style={[estilos.carouselCard, { backgroundColor: item.cor }]}
                            elevation={2}
                            onPress={() => mostrarFeedback(item.titulo)}
                            accessibilityLabel={`Card de destaque: ${item.titulo}`}
                            accessibilityHint={`Abre o destaque ${item.titulo}`}
                        >
                            <Card.Content>
                                <Text variant='titleMedium' style={[estilos.carouselTitulo, { color: item.texto }]}>
                                    {item.titulo}
                                </Text>
                                <Text variant='bodySmall' style={estilos.carouselDesc}>
                                    {item.descricao}
                                </Text>
                            </Card.Content>
                        </Card>
                    )}
                />

                <Text variant='headlineSmall' style={estilos.titulo}>
                    Minhas Tarefas 📋
                </Text>
                <Text variant='bodyMedium' style={estilos.descricao}>
                    Organize seu dia com foco e produtividade.
                </Text>
                <Divider style={estilos.divisor} />

                {tarefas.map((tarefa) => (
                    <List.Item
                        key={tarefa.id}
                        title={tarefa.texto}
                        titleStyle={[estilos.tarefaTexto, tarefa.feita && estilos.tarefaConcluida]}
                        left={() => (
                            <Checkbox
                                status={tarefa.feita ? 'checked' : 'unchecked'}
                                onPress={() => alternarTarefa(tarefa.id)}
                                color={tema.primary}
                            />
                        )}
                        onPress={() => alternarTarefa(tarefa.id)}
                        style={[estilos.tarefaItem, tarefa.feita && estilos.tarefaItemConcluida]}
                        accessibilityLabel={`Tarefa: ${tarefa.texto}`}
                        accessibilityHint='Toque para marcar como concluída'
                    />
                ))}
            </ScrollView>

            <FAB
                icon='plus'
                label='Nova Tarefa'
                style={estilos.fab}
                color={tema.onPrimary}
                onPress={() => mostrarFeedback('Nova tarefa adicionada!')}
                accessibilityLabel='Adicionar nova tarefa'
            />

            <Snackbar
                visible={snackVisible}
                onDismiss={() => setSnack(false)}
                duration={2500}
                style={estilos.snackbar}
                action={{
                    label: 'OK',
                    onPress: () => setSnack(false),
                }}
            >
                {snackMsg}
            </Snackbar>
        </PaperProvider>
    );
}

const estilos = StyleSheet.create({
    appBar: {
        backgroundColor: tema.primary,
    },
    appBarTitulo: {
        color: tema.onPrimary,
        fontWeight: 'bold',
    },
    scroll: {
        flex: 1,
        backgroundColor: tema.background,
    },
    scrollConteudo: {
        paddingTop: 16,
        paddingBottom: 120,
    },
    carousel: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        gap: 12,
    },
    carouselCard: {
        width: LARGURA * 0.7,
        borderRadius: 16,
    },
    carouselTitulo: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    carouselDesc: {
        color: tema.onSurfaceVariant,
    },
    titulo: {
        color: tema.primary,
        fontWeight: 'bold',
        marginBottom: 8,
        paddingHorizontal: 16,
    },
    descricao: {
        color: tema.secondary,
        marginBottom: 16,
        paddingHorizontal: 16,
    },
    divisor: {
        backgroundColor: tema.outline,
        marginBottom: 8,
        marginHorizontal: 16,
    },
    tarefaItem: {
        backgroundColor: tema.surfaceContainer,
        borderRadius: 8,
        marginBottom: 8,
        marginHorizontal: 16,
    },
    tarefaItemConcluida: {
        backgroundColor: tema.primaryContainer,
    },
    tarefaTexto: {
        color: tema.onSurface,
        fontSize: 16,
    },
    tarefaConcluida: {
        textDecorationLine: 'line-through',
        color: tema.outline,
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 24,
        backgroundColor: tema.primary,
    },
    snackbar: {
        backgroundColor: tema.inverseSurface,
        marginBottom: 80,
    },
});

