# Clínica Veterinária Patas Felizes

Landing page com integração em JavaScript simulando as entidades e regras de negócio do banco de dados relacional (SQLite) desenvolvido na atividade de **Banco de Dados I**.

## Funcionalidades
- **Catálogo interativo:** visualização e filtro de procedimentos e vacinas.
- **Equipe veterinária:** listagem de profissionais, especialidades e CRMV.
- **Cadastro e agendamento:** formulário com validação de CPF (11 dígitos), CEP (8 dígitos), peso maior que zero, compatibilidade entre espécie e raça, unicidade de microchip e bloqueio de conflito de horário por veterinário.
- **Persistência local:** armazenamento dos registros no `localStorage` com busca em tempo real, exclusão e restauração dos dados iniciais.

## Estrutura de Arquivos
- `index.html`: estrutura da página e formulários.
- `style.css`: layout responsivo e estilização.
- `script.js`: lógica de renderização, filtros, validações e persistência.
- `README.md`: documentação do projeto.
- `.gitignore`: arquivos ignorados pelo Git.

## Como Executar Localmente
1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão *Live Server* no VS Code).
