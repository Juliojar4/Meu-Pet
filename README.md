# MeuPet - Gestão de Saúde para Pets

MeuPet é uma aplicação web completa para gestão da saúde preventiva de pets, centralizando dados de vacinação, consultas e histórico clínico. Voltada a tutores e veterinários, oferece cadastro multipet, filtros, base escalável e preparada para integrações futuras.

## 🚀 Tecnologias Utilizadas

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **shadcn/ui** - Componentes UI acessíveis
- **Lucide React** - Ícones
- **date-fns** - Manipulação de datas
- **Zod** - Validação de formulários
- **React Hook Form** - Gerenciamento de formulários

## 📁 Estrutura do Projeto

```
meupet-frontend/
├── src/
│   ├── app/                    # Páginas Next.js (App Router)
│   │   ├── (auth)/            # Rotas de autenticação
│   │   ├── (dashboard)/       # Rotas do dashboard
│   │   ├── layout.tsx         # Layout raiz
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Estilos globais
│   ├── components/            # Componentes React
│   │   ├── ui/               # Componentes shadcn/ui
│   │   ├── layout/           # Componentes de layout
│   │   ├── auth/             # Componentes de autenticação
│   │   ├── dashboard/        # Componentes do dashboard
│   │   └── pets/             # Componentes de pets
│   ├── lib/                  # Utilitários
│   ├── types/                # Tipos TypeScript
│   ├── hooks/                # Hooks customizados
│   ├── data/                 # Dados mock
│   └── config/               # Configurações
├── public/                   # Arquivos estáticos
└── package.json
```

## 🛠️ Instalação e Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/juliojar4/Meu-Pet.git
cd Meu-Pet/meupet-frontend
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o projeto em modo desenvolvimento:

```bash
npm run dev
```

4. Acesse no navegador:

```
http://localhost:3000
```

## 🎨 Design System

### Cores Principais

- **Primary**: `#FF6B35` (Laranja)
- **Secondary**: `#6B6B6B` (Cinza)
- **Background**: Branco com gradientes

### Componentes

- Utiliza shadcn/ui para consistência
- Design responsivo (mobile-first)
- Acessibilidade integrada

## 📊 Funcionalidades

### ✅ Implementadas

- [x] Landing page responsiva
- [x] Sistema de autenticação (mock)
- [x] Dashboard com métricas
- [x] Listagem de pets
- [x] Cadastro de pets
- [x] Sistema de lembretes
- [x] Design system completo

### 🚧 Em Desenvolvimento

- [ ] Integração com backend
- [ ] Sistema de notificações
- [ ] Upload de fotos
- [ ] Agendamentos veterinários
- [ ] Relatórios de saúde

## 📝 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run start    # Inicia servidor de produção
npm run lint     # Executa linting
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Autores

- **Julio Jar** - _Desenvolvimento_ - [GitHub](https://github.com/juliojar4)

## 🙏 Agradecimentos

- Next.js Team
- shadcn/ui
- Comunidade React
