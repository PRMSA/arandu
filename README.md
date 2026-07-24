# 🤖 Arandu LLM CLI                             
Arandu é uma interface de linha de comando minimalista e poderosa para interagir com modelos de linguagem (LLMs) que utilizam a API compatível com OpenAI. Desenvolvido com **Deno**, **TypeScript** e **Effect**, o projeto foca em simplicidade, tipagem forte e robustez no tratamento de erros.

## ✨ Características

- 🚀 **Interação Flexível**: Envie prompts diretamente via argumentos de CLI, modo interativo ou pelos pipes do terminal.
- ⚙️ **Configurável**: Suporte a customização de `model`, `system prompt` e `reasoning_effort`.
- 🌐 **Multi-Provider**: Configurável para funcionar com qualquer endpoint compatível com OpenAI (ex: Cerebras, Novita, OpenAI).
- 🛡️ **Tratamento de Erros**: Implementado com a biblioteca `effect` para garantir que falhas na API ou no ambiente sejam tratadas graciosamente.

## 🛠️ Pré-requisitos

- [Deno](https://deno.com/) versão >= 2.5 recomendada

## ⚙️ Configuração

O projeto utiliza variáveis de ambiente para autenticação e definição do endpoint. Crie um arquivo `.env` e `.env.secrets` na raiz do projeto.

Em .env.secrets coloque sua api key:
```env
ARANDU_API_KEY=seu_token_aqui
```
Em .env coloque a base url compatível com a api da open ai:
```env
ARANDU_BASE_URL=https://api.cerebras.ai/v1 # ou outro endpoint compatível
```

## Como usar como utilitário
Primeiro instala globalmente e depois inicia as variáveis no ambiente
```bash
deno task g-install
set -a
. .env
. .env.secrets
set +a
```
Feito isso é só usar:
```bash
arandu -p "hi"
```



## 🚀 Como Executar

O projeto possui uma tarefa configurada no `deno.json` para facilitar a execução:

```bash
deno task run
```

Este comando carrega automaticamente os arquivos `.env` e aplica as permissões de rede e ambiente necessárias.

## 📖 Guia de Uso

### Argumentos de Linha de Comando

| Argumento Curto | Argumento Longo | Descrição | Padrão |
| :--- | :--- | :--- | :--- |
| `-m` | `--model` | Modelo a ser utilizado | `gpt-oss-120b` |
| `-r` | `--reasoning` | Esforço de raciocínio (`low`, `medium`, `high`) | `medium` |
| `-s` | `--system` | Prompt de sistema (instruções iniciais) | `""` |
| `-p` | `--prompt` | A pergunta ou comando para a IA | `""` |

### Exemplos

**1. Pergunta rápida via CLI:**
```bash
deno task run -p "Explique o que é recursividade em programação"
```

**2. Definindo um modelo e sistema específicos:**
```bash
deno task run -m "llama-3.1-70b" -s "Você é um especialista em Rust" -p "Como criar um Smart Pointer?"
```

**3. Modo Interativo:**
Se você executar o comando sem o argumento `-p`, o Arandu abrirá um prompt interativo:
```bash
deno task run
>>> [Sua pergunta aqui]
```

**4. Usando Pipes:**
```bash
cat main.ts | deno task run -p "explique o arquivo"
```

## 🏗️ Arquitetura Técnica

- **`cli.ts`**: Ponto de entrada; gerencia a orquestração entre argumentos de CLI, entrada de usuário e chamada de API.
- **`objectMapper.ts`**: Utilitário genérico para parse de argumentos com suporte a valores padrão e validações.
- **`endpoint_config.ts`**: Gerencia a recuperação de credenciais e configuração do cliente OpenAI.
- **`Message.ts`**: Encapsula a lógica de gerenciamento e envio de mensagens utilizando `Effect.tryPromise` para captura de exceções.
- **`stdin.helper.ts`**: Manipula a leitura de entrada do teclado com suporte a timeouts.

## 📄 Licença

Este projeto está licenciado sob a licença MIT.
