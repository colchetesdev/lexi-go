# LexiGo

LexiGo é um aplicativo para aprender vocabulário de tecnologia em inglês, com explicações em português e inglês. O projeto usa React Native, Expo e TypeScript e pode ser executado em Android, iOS e web.

## O que o aplicativo oferece

- Palavra do dia com pronúncia em áudio.
- Catálogo pesquisável de termos técnicos, com filtros combináveis por múltiplas categorias e níveis de dificuldade, além do progresso de aprendizagem.
- Definições, exemplos de uso e pronúncia dos termos.
- Marcação de termos aprendidos, histórico e revisão diária.
- Estatísticas de progresso.
- Interface disponível em português e inglês.

O progresso, o histórico e o idioma selecionado ficam salvos localmente no dispositivo.

Na busca, é possível combinar várias categorias e dificuldades ao mesmo tempo. A opção “Todos” limpa a seleção do respectivo grupo; os filtros de categoria, dificuldade e progresso são aplicados em conjunto.

## Requisitos

- Node.js e npm.
- Expo CLI, executado pelo `npx` incluído no fluxo abaixo.
- Para testar em celular: Expo Go ou um emulador Android/iOS.

## Instalação e execução

Abra o terminal na pasta `app` e instale as dependências:

```bash
cd app
npm install
```

Inicie o Expo:

```bash
npm start
```

Use o QR code com o Expo Go ou escolha uma plataforma no terminal. Também é possível iniciar diretamente:

```bash
npm run android
npm run ios
npm run web
```

## Verificação de tipos

Para conferir os tipos TypeScript sem gerar arquivos de saída:

```bash
npm exec tsc -- --noEmit
```

## Organização do código

```text
app/
├── App.tsx                 # Inicialização, fontes, idioma e navegação
├── app.json                # Configuração do Expo
└── src/
    ├── components/         # Componentes reutilizáveis
    ├── context/            # Estado global do idioma
    ├── data/               # Catálogo, conteúdo e progresso local
    ├── i18n/               # Textos da interface em português e inglês
    ├── routes/              # Rotas e navegação
    ├── screens/             # Telas do aplicativo
    ├── styles/              # Estilos compartilhados
    └── types/               # Tipos TypeScript
```

## Tecnologias principais

- React Native e Expo
- TypeScript
- React Navigation
- AsyncStorage para persistência local
- Expo Speech para pronúncia

## Contribuição

1. Crie uma branch para sua alteração.
2. Faça as mudanças na pasta `app`.
3. Execute `npm exec tsc -- --noEmit`.
4. Abra um pull request descrevendo o que mudou.

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
