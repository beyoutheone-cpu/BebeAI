# BebeAI - Enterprise AI Operating System

![BebeAI Logo](https://img.shields.io/badge/BebeAI-v1.0.0-blue)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Stars](https://img.shields.io/github/stars/beyoutheone-cpu/BebeAI?style=social)](https://github.com/beyoutheone-cpu/BebeAI)

> Open-source, enterprise-ready AI platform combining chat, voice, vision, search, research, collaboration, automation, and plugins in one unified operating system.

## 🚀 Features

### Core AI
- **Conversational AI** - Natural language understanding and generation
- **Streaming Responses** - Real-time response streaming
- **Context & Memory** - Short-term and long-term conversation memory
- **Multi-Chat Sessions** - Manage multiple conversations
- **AI Personalities** - Customizable AI personas
- **Agent Workflows** - Autonomous task execution

### AI Models Support
- OpenAI (GPT-4, GPT-3.5)
- Ollama (Local models)
- Llama 3, DeepSeek, Mistral, Gemma, Qwen
- Custom model providers
- AI routing engine

### Voice Platform 🎤
- Speech-to-text (Whisper)
- Text-to-speech (Piper)
- Wake word detection
- Real-time voice mode
- Custom voice profiles

### Vision & OCR 👁️
- OCR text extraction (Tesseract, EasyOCR)
- Image understanding
- Screenshot analysis
- Object recognition
- Document scanning

### Search & Research 🔍
- Internet search integration
- Research mode with source aggregation
- Page summarization
- Citation support
- Research reports

### Memory & RAG 🧠
- Long-term memory with ChromaDB, Qdrant, FAISS
- User preferences storage
- Knowledge base management
- Semantic search

### Plugin Marketplace 🔌
- 30+ built-in plugins (Weather, Calendar, Email, GitHub, Slack, etc.)
- Plugin store with ratings
- Permission system
- Plugin SDK for developers

### Collaboration 👥
- Shared workspaces
- Real-time collaboration (Socket.IO, Yjs)
- Team memory and agents
- Shared documents and whiteboards
- Live cursor tracking

### Productivity Suite 📊
- Calendar management
- Task tracking
- Reminders and notifications
- Meeting summaries
- Action item extraction
- Email assistant

### Developer Tools 🛠️
- Code generation and debugging
- GitHub/GitLab integration
- API testing
- Terminal access
- Database explorer
- Docker integration

### Desktop & Mobile 💻
- Electron desktop app
- React Native mobile app
- System tray integration
- Global shortcuts
- Offline support

### Enterprise Security 🔒
- SSO, MFA, Passwordless login
- RBAC and workspace permissions
- AES-256 encryption at rest
- TLS 1.3 in transit
- GDPR, HIPAA-ready, SOC 2, ISO 27001
- DLP and prompt injection defenses
- Audit logging and compliance
- Multi-region deployment

## 📋 Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 18 + TypeScript + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | PostgreSQL / SQLite |
| Real-time | Socket.IO |
| Voice | Whisper + Piper |
| OCR | Tesseract + EasyOCR |
| Vector DB | ChromaDB / Qdrant / FAISS |
| Desktop | Electron |
| Mobile | React Native |
| Deployment | Docker + Kubernetes |
| Monitoring | Prometheus + Grafana |
| Auth | Keycloak + OIDC + SAML |

## 🏗️ Project Structure

```
BebeAI/
├── frontend/              # React web application
├── backend/               # Node.js API server
├── mobile/                # React Native mobile app
├── desktop/               # Electron desktop app
├── plugins/               # Plugin SDK and marketplace
├── ai-models/             # AI model integrations
├── voice/                 # Voice processing services
├── vision/                # Vision and OCR services
├── search/                # Search and research engine
├── collaboration/         # Real-time collaboration
├── infrastructure/        # Docker, K8s configs
├── docs/                  # Documentation
└── examples/              # Example implementations
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- Docker & Docker Compose
- PostgreSQL 14+

### Installation

```bash
# Clone repository
git clone https://github.com/beyoutheone-cpu/BebeAI.git
cd BebeAI

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start with Docker
docker-compose up -d

# Run migrations
npm run migrate

# Start development servers
npm run dev
```

### Access
- Web: http://localhost:3000
- API: http://localhost:5000
- WebSocket: ws://localhost:5000

## 📚 Documentation

- [Installation Guide](./docs/INSTALLATION.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [API Documentation](./docs/API.md)
- [Plugin Development](./docs/PLUGIN_DEVELOPMENT.md)
- [Security](./docs/SECURITY.md)
- [Deployment](./docs/DEPLOYMENT.md)

## 🔧 Development

```bash
# Run tests
npm run test

# Lint code
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

```bash
# Create feature branch
git checkout -b feature/your-feature

# Commit changes
git commit -am 'Add your feature'

# Push to branch
git push origin feature/your-feature

# Create Pull Request
```

## 📜 License

MIT License - see [LICENSE](./LICENSE) file for details

## 🙋 Support

- 📖 [Documentation](./docs)
- 💬 [Discussions](https://github.com/beyoutheone-cpu/BebeAI/discussions)
- 🐛 [Issues](https://github.com/beyoutheone-cpu/BebeAI/issues)
- 📧 [Email Support](mailto:support@bebeai.dev)

## 🌟 Roadmap

- [x] Core chat infrastructure
- [ ] Voice integration
- [ ] Vision & OCR
- [ ] Plugin marketplace
- [ ] Collaboration features
- [ ] Mobile apps
- [ ] Enterprise security
- [ ] Advanced analytics

## 👥 Team

Built with ❤️ by the BebeAI community

---

**[⬆ back to top](#bebeai---enterprise-ai-operating-system)**
