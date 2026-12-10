# IndexCOF — Índice de Aulas do Curso Online de Filosofia

## Visão Geral  

Este projeto consiste em uma página web interativa que serve como índice completo para as aulas do Curso Online de Filosofia (COF) ministrado por Olavo de Carvalho. A ferramenta permite navegação intuitiva pelas aulas e acesso rápido aos materiais de referência utilizados em cada sessão.  

**🔗 Acesse o projeto em:** [https://luisrpavanello.github.io/COF/index.html](https://luisrpavanello.github.io/COF/index.html)  

## 🎧 Aulas em áudio

Acesse [IndexCOF](https://cofindex.github.io/#audio-acervo) para buscar e ouvir as aulas na mesma página do índice. Os arquivos são disponibilizados pelo [Internet Archive](https://archive.org/details/COFemAudio).

## ✨ Funcionalidades Principais  

### Navegação Inteligente  
- **Tabela de Aulas Organizada**: Visualize todas as aulas em formato tabular com:  
  - Número da aula  
  - Data de realização  
  - Título provisório  
  - Duração  
  - Acesso rápido aos materiais  

### Sistema de Referência Bibliográfica  
- **Modal Interativo**:  
  - Acesso instantâneo à lista completa de livros mencionados  
  - Detalhes por obra:  
    - Título completo  
    - Autor(es)  
    - Timestamp exato da menção  
    - Citação contextual relevante  

### Infraestrutura  
- **Arquitetura Dinâmica**:  
  - Dados carregados via `data.json` para fácil atualização  
  - Design responsivo que se adapta a qualquer dispositivo  
  - Código modular para manutenção simplificada  

## 🛠️ Estrutura Técnica  

```
COF-Indice/  
├── index.html          # Estrutura principal da página  
├── script.js           # Lógica de interação e carregamento dinâmico  
├── data.json           # Banco de dados de referências bibliográficas  
└── README.md           # Documentação do projeto  
```  

## 🚀 Como Usar  

1. **Acesso Online**  
   - Basta visitar [https://luisrpavanello.github.io/COF/index.html](https://luisrpavanello.github.io/COF/index.html) para usar a versão hospedada.  

2. **Execução Local**  
   - Clone o repositório ou faça o download dos arquivos.  
   - Abra `index.html` em qualquer navegador moderno.  

3. **Interação**  
   - Clique em **"Ver livros"** em qualquer aula para abrir o modal com as referências bibliográficas.  
   - Feche o modal clicando em **"Fechar"** ou fora da área de conteúdo.  

## 🎨 Roadmap de Melhorias (Contribuições Bem-Vindas!)  

### Prioridades de Desenvolvimento  
- Página web simples que organiza as aulas do Curso Online de Filosofia de Olavo de Carvalho, permitindo visualizar os livros mencionados em cada aula. 

### Como Contribuir  
1. Faça um fork do projeto.  
2. Crie sua branch (`git checkout -b feature/nova-funcionalidade`).  
3. Commit suas mudanças (`git commit -m 'Adiciona recurso X'`).  
4. Push para a branch (`git push origin feature/nova-funcionalidade`).  
5. Abra um Pull Request.  

## 📌 Notas de Versão  

**v1.0.0** (Atual)  
- Lançamento inicial com funcionalidades básicas.  
- Suporte para múltiplas aulas.  
- Interface otimizada para desktop e mobile.  

**Próximas Atualizações**  
- Dark mode automático.  
- Marcadores de progresso de leitura.  
- Integração com sistemas de anotações.  

## 📧 Contato  

Para dúvidas, sugestões ou contribuições, entre em contato:  
✉️ **Luis R. Pavanello** – [luisrpavanello@gmail.com](mailto:luisrpavanello@gmail.com)  

---

*Projeto desenvolvido e mantido por Luis Pavanello – © 2023*
## Apoio e livros afiliados

Edite `monetizacao.js` para configurar `apoioUrl` com o endereço HTTPS da sua página de apoio e `amazonAssociadosTag` com seu identificador aprovado do programa Amazon Associados Brasil. Valores vazios mantêm os respectivos recursos ocultos; não há cobranças ou cadastro automáticos. Os links de livros fazem uma busca por título e autor, portanto o usuário deve conferir a edição antes de comprar. Confira as regras e divulgações exigidas pelo programa escolhido antes de ativar os links.

## Desenvolvimento e revisão

O trabalho de desenvolvimento fica na branch `development`. A cada push nela e a cada pull request para `main`, o GitHub Actions valida JavaScript e JSON, executa os testes e disponibiliza o artefato `indexcof-previa` na execução do workflow. Baixe e extraia o artefato e execute `python3 -m http.server 8000` na pasta extraída; acesse `http://localhost:8000`. Configure URLs e identificadores reais antes de validar os botões. Esse workflow não publica o site: a publicação de produção continua separada e depende da integração da branch com a configuração existente do GitHub Pages.

O convite de apoio aparece após 30 minutos com a página aberta, uma vez por carregamento e apenas se houver um link de apoio configurado. Para visualizar imediatamente no computador local, acesse `http://localhost:8000/?ver-convite`; esse atalho só funciona em localhost.
