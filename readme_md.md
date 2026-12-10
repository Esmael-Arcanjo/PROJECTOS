# 🚀 Guia de Deploy e Configuração - FastAPI no Ubuntu

Este guia passo a passo ensina como preparar um servidor Ubuntu, clonar o repositório, configurar o ambiente virtual, instalar as dependências, configurar o serviço systemd e habilitar o HTTPS com Certbot.

---

## 📌 Passo 1: Atualizar o sistema e instalar dependências
Garanta que o seu servidor está com os pacotes mais recentes e com as ferramentas essenciais (Python, pip, venv e Git) instaladas.

```bash
# Atualiza a lista de pacotes disponíveis e faz o upgrade de todos os programas desatualizados do sistema
sudo apt update && sudo apt upgrade -y

# Instala o gerenciador de pacotes do Python, o criador de ambientes virtuais e o Git
sudo apt install python3-pip python3-venv git -y
```

---

## 📌 Passo 2: Clonar o repositório do GitHub
Baixe o código-fonte do seu projeto para dentro da instância do servidor.

```bash
# Clona o repositório remoto do GitHub para uma pasta local no servidor
git clone https://github.com/Esmael-Arcanjo/backend.git

# Atualiza o repositório local com as alterações mais recentes vindas do GitHub (execute dentro da pasta do projeto)
git pull
```

---

## 📌 Passo 3: Criar e ativar o ambiente virtual (venv)
Isolar as dependências do projeto evita conflitos com outras aplicações Python do servidor.

```bash
# Cria um ambiente virtual chamado "venv" na pasta atual
python3 -m venv venv

# Ativa o ambiente virtual para que os pacotes instalados fiquem isolados nele
source venv/bin/activate
```

---

## 📌 Passo 4: Instalar as dependências do projeto
Instale as bibliotecas necessárias listadas no arquivo do projeto.

```bash
# Atualiza o pip para a versão mais recente dentro do ambiente virtual
pip install --upgrade pip

# Instala todas as dependências listadas no arquivo requirements.txt (como FastAPI e Uvicorn)
pip install -r requirements.txt

# Abre o editor de texto Nano para criar ou editar o arquivo de dependências requirements.txt
nano requirements.txt
```

---

## 📌 Passo 5: Configurar e iniciar o serviço Systemd (Produção)
Para rodar a aplicação em segundo plano de forma contínua e garantir que reinicie junto com o servidor.

```bash
# Nota: Pressione Ctrl + C para parar o servidor se ele estiver rodando manualmente no terminal

# Cria e abre o arquivo de configuração do serviço systemd para o FastAPI
sudo nano /etc/systemd/system/fastapi.service

# Recarrega o gerenciador do systemd para reconhecer o novo serviço criado
sudo systemctl daemon-reload

# Para reiniciar o projeto
sudo systemctl restart fastapi
# Inicia o serviço do FastAPI imediatamente
sudo systemctl start fastapi

# para saber qual foi a falha
sudo journalctl -u fastapi -n 40 --no-pager

sudo journalctl -u fastapi -f
# Com o terminal aberto mostrando os logs, vá até a página web e clique em "Pagar com cartão" novamente. O terminal vai mostrar a linha exata do erro em Python 

# Configura o serviço para iniciar automaticamente sempre que a máquina for ligada
sudo systemctl enable fastapi

# Verifica o status atual do serviço (se está rodando, erros ou logs recentes)
sudo systemctl status fastapi
```

---

## 📌 Passo 6: Ativar o HTTPS (SSL) com o Certbot
Gera um certificado SSL gratuito para a sua aplicação rodar com segurança via HTTPS.

```bash
# Instala o Certbot e o plugin de integração com o Nginx
sudo apt install certbot python3-certbot-nginx -y

# Solicita e configura automaticamente o certificado SSL para o domínio especificado
sudo certbot --nginx -d api.leamse.com
```

# para listar as pasta
ls -la /etc/nginx/sites-available/

# reiniciar
sudo systemctl restart nginx
# para verifcar 
sudo nginx -t

---

## 📌 Comandos Úteis para Desenvolvimento

```bash
# Inicia o servidor Uvicorn escutando em todas as interfaces de rede na porta definida pela variável de ambiente $PORT
uvicorn app.main:app --host 0.0.0.0 --port $PORT

# Inicia o servidor Uvicorn manualmente na porta padrão 8000
uvicorn app.main:app --host 0.0.0.0 --port 8000

# Inicia o Uvicorn com o modo de recarga automática ativado (ótimo para testes e desenvolvimento local)
uvicorn app.main:app --reload
```

---

## 📌 Comandos do Git para Atualizar o Repositório

```bash
# Adiciona todos os arquivos modificados para a área de stage (preparação)
git add .
# Cria um commit salvando as alterações com uma mensagem descritiva
git commit -m "Atualizado"
# Envia as alterações locais para o repositório remoto na branch principal (main)
git push origin main
```



Gestao@14#$



Dashboard modular com a identidade visual inspirada em editores de código (estilo VS Code), trazendo a barra lateral com a árvore de produtos ativos e as abas abertas no centro para multitarefa fluida.

Você é um desenvolvedor full-stack especialista em SaaS. Quero que construa a Versão 1.0 (MVP) do meu SaaS modular. 

O foco deste primeiro ciclo é criar a ESTRUTURA BASE DO WORKSPACE (estilo IDE / VS Code) e o MÓDULO 1: CRM DE VENDAS.

---

### 1. CONCEITO DE DESIGN E INTERFACE (UI/UX)
- Tema: Dark Mode moderno, minimalista e focado em produtividade (inspiração: VS Code, Linear, Supabase).
- Layout Principal:
  1. Activity Bar (Barra Lateral Esquerda extrema): Ícone de busca rápida (Ctrl+K), Ícone do Workspace/Arquivos, Ícone de Configurações e Ícone de Faturamento.
  2. Árvore de Módulos (Sidebar de Navegação Dinâmica):
     - Exibir apenas os módulos que a empresa contratou/ativou.
     - Nesta v1.0, mostrar a pasta principal: "CRM DE VENDAS" (Ativo) com os sub-itens: "Funil de Vendas (Kanban)", "Leads & Contatos" e "Relatórios".
     - Mostrar também a pasta "APIS & CONSUMO" (Ativo) com sub-itens: "Email API" e "Logs".
     - No final da lista, mostrar outros módulos desativados com ícone de cadeado (ex: ERP, RH, Atendimento Chatbot).
  3. Navegação por Abas (Top Tabs): Permitir que o usuário abra múltiplas telas em abas dentro da aplicação (ex: Aba 1: "Funil de Vendas", Aba 2: "Lead: Maria Silva").
  4. Barra de Status (Rodapé fino): Exibir status do sistema, atalhos, valor da assinatura atual e saldo/consumo de API em tempo real.

---

### 2. FUNCIONALIDADES DO MÓDULO CRM DE VENDAS
Crie uma experiência completa de CRM Kanban:
- Visualização em Colunas Kanban:
  - Etapas padrão: "Novo Lead", "Contato Inicial", "Proposta Enviada", "Fechamento".
  - Capacidade de arrastar e soltar (Drag and Drop) os cards entre as colunas.
- Cards de Negócios (Deals):
  - Exibir Nome do Lead/Empresa, Valor da Negociação (R$), Origem (Formulário, WhatsApp, Indicação) e Tag de Prioridade.
  - Ao clicar em um card, abrir um painel lateral de detalhes (Inspector Panel à direita) mostrando:
    - Informações de contato (Nome, E-mail, Telefone/WhatsApp).
    - Histórico de interações / Linha do tempo.
    - Campo de envio rápido de e-mail ou nota interna.
- Ações Rápidas:
  - Botão de "+ Novo Lead" para cadastrar manualmente.
  - Endpoints de API/Webhook prontos para receber novos leads automaticamente de formulários externos.

---

### 3. ESTRUTURA TÉCNICA E BANCO DE DADOS
- Multi-tenancy: O sistema precisa aceitar múltiplos clientes (Workspaces/Empresas). Os dados da Empresa A nunca podem misturar com os da Empresa B.
- Tabelas principais a serem criadas no banco de dados:
  - Users & Workspaces (Usuários e Empresas)
  - Modules & Subscriptions (Quais módulos estão ativos para cada Workspace)
  - Pipelines & Stages (Funis de Venda e Colunas personalizáveis)
  - Leads & Deals (Contatos e Negócios no Kanban)
  - API_Keys & Usage_Logs (Para controle de consumo das APIs no modelo pay-as-you-go)

---

### 4. REQUISITOS DE DESENVOLVIMENTO
- Crie componentes limpos, reutilizáveis e responsivos.
- Use dados fictícios (Mock Data) para preencher o Kanban com alguns leads reais de exemplo (ex: "Maria Silva - Tech Solutions", "João Pedro - Orçamento X") para que o sistema fique 100% funcional e visualizável logo no primeiro render.
- Comece gerando a estrutura completa do layout, o menu lateral com árvore de pastas, o header com abas e a tela do Kanban funcionando.

Por favor, adicione as seguintes funcionalidades de UI na barra lateral de navegação (Sidebar onde ficam os módulos/produtos):

1. **Recolher / Ocultar (Collapsible Sidebar):** 
   - Permitir fechar/ocultar a barra lateral com 1 clique (através de um ícone/botão de toggle ou usando o atalho de teclado `Ctrl + B`), deixando apenas os ícones principais visíveis ou ocultando-a completamente para dar mais espaço ao Workspace central.

2. **Redimensionar (Resizable Panel):**
   - Adicionar a capacidade de puxar a borda direita da barra lateral para a esquerda ou direita (Drag to resize), permitindo que o usuário ajuste a largura da barra conforme sua preferência.

3. **Animação Fluida:**
   - Garantir que a transição de abrir, fechar e redimensionar seja suave e ajuste automaticamente o tamanho do painel central (Kanban e abas).

Para finalizar o Módulo de CRM de Vendas com chave de ouro, adicione:
1. Um botão de "Exportar Contatos (CSV)" na aba de Leads & Contatos.
2. Filtros rápidos na parte superior do Kanban para filtrar por Responsável (Vendedor) e por Etiqueta (Alta, Média, Baixa).
3. Capacidade de personalizar e renomear as colunas do funil de vendas nas configurações da empresa.

Este tag (Admin) no workspace é o administrador da empresa cliente. 

Agora preciso que você crie a visão de SUPER ADMIN (Dono do SaaS), acessível apenas pelo dono da plataforma. Crie um painel isolado (ex: rota /admin-master) com as seguintes métricas globais:

1. Visão Geral de Clientes: Total de empresas cadastradas, quantas estão ativas, em trial ou canceladas.
2. Faturamento Global (MRR): Gráfico de receita recorrente mensal, faturamento total do mês e saldo a receber.
3. Métricas de API: Volume total de consumo de APIs (Email, Pagamentos) acumulado de todos os clientes.
4. Gestão de Accounts: Tabela para listar todos os Workspaces clientes, com opção de suspender, ativar ou alterar o plano de qualquer empresa manualmente.
