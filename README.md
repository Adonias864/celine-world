# CELINE WORLD 🌎✨

Um mundo virtual 2D de personagens fofinhos, personalização e aventuras.

## Primeira versão criada
- Tela inicial responsiva com identidade visual CELINE WORLD.
- Estilo visual 2D lateral.
- Criador de personagens.
- Até 5 personagens na interface.
- Personalização inicial: nome, tom de pele, estilo e cor do cabelo e roupa.
- Modo demonstração com salvamento local no navegador.

## Tecnologias
- HTML, CSS e JavaScript.
- GitHub Pages para hospedar os arquivos.
- Firebase Authentication e Realtime Database serão conectados na próxima etapa.

## Publicar no GitHub Pages
1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch **main** e a pasta **/ (root)**.
4. Salve e aguarde a publicação.

## Próxima etapa: Firebase
O cadastro/login real e o salvamento em nuvem ainda não estão ativados. O arquivo `firebase-config.example.js` é somente um modelo de configuração, sem credenciais válidas. Na próxima etapa vamos conectar Firebase Authentication e um banco de dados para que cada conta tenha seus próprios personagens sincronizados entre dispositivos. Nunca publique chaves privadas de service accounts.

## Testar
Abra o site pelo GitHub Pages. Clique em **Começar a jogar** ou em **Entrar / Criar conta → Experimentar sem conta**. O modo demonstração salva os personagens somente no navegador/dispositivo atual.