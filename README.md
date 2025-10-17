# Code Review Assistant

An automated code review tool that leverages LLM (Large Language Model) integration to analyze source code for readability, maintainability, security, and performance issues.

## 🚀 Features

- **Automated Code Analysis**: Upload code files and get comprehensive reviews
- **Multi-Language Support**: Supports Python, JavaScript, TypeScript, Java, C++, C#, PHP, Ruby, Go, Rust, Kotlin, Swift
- **Detailed Scoring**: Get scores for readability, maintainability, security, and performance
- **Interactive Dashboard**: Modern React-based web interface
- **Report Storage**: SQLite database for storing and managing review reports
- **RESTful API**: FastAPI backend with comprehensive endpoints
- **LLM Integration**: OpenAI GPT-4 integration for intelligent code analysis

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │   FastAPI Backend │    │   OpenAI API    │
│                 │    │                 │    │                 │
│  - Dashboard    │◄──►│  - File Upload  │◄──►│  - Code Analysis │
│  - Review Cards │    │  - Review API   │    │  - LLM Insights  │
│  - Statistics   │    │  - Database     │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                       ┌─────────────────┐
                       │   SQLite DB     │
                       │                 │
                       │  - Reviews      │
                       │  - Statistics   │
                       └─────────────────┘
```

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: ORM for database operations
- **SQLite**: Lightweight database for development
- **OpenAI API**: GPT-4 integration for code analysis
- **Pydantic**: Data validation and settings management

### Frontend
- **React 18**: Modern UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful icon library

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- OpenAI API key

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd code-review-assistant
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\\Scripts\\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r ../requirements.txt

# Set up environment variables
cp ../env.example .env
# Edit .env and add your OpenAI API key
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
```

### 4. Environment Configuration

Create a `.env` file in the backend directory. Choose either SQLite (default) or MySQL.

```env
# OpenAI
OPENAI_API_KEY=your_openai_api_key_here

# Database (choose one)
# SQLite (default)
DATABASE_URL=sqlite:///./code_reviews.db

# MySQL (example)
# DATABASE_URL=mysql+pymysql://code_user:StrongP@ssw0rd!@localhost:3306/code_reviews?charset=utf8mb4

# App
SECRET_KEY=your_secret_key_here
DEBUG=True
```

### 5. Run the Application

#### Start the Backend Server

```bash
cd backend
python main.py
```

The API will be available at `http://localhost:8000`

#### Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📚 API Documentation

### Endpoints

#### Upload Code for Review
```http
POST /api/review
Content-Type: multipart/form-data

Body: file (code file)
```

#### Get All Reviews
```http
GET /api/reviews?skip=0&limit=100
```

#### Get Specific Review
```http
GET /api/reviews/{review_id}
```

#### Delete Review
```http
DELETE /api/reviews/{review_id}
```

#### Get Statistics
```http
GET /api/stats
```

### Response Examples

#### Review Response
```json
{
  "id": 1,
  "filename": "example.py",
  "file_path": "uploads/uuid_example.py",
  "code_content": "def hello():\n    print('Hello, World!')",
  "review_report": "Detailed analysis...",
  "readability_score": 8.5,
  "maintainability_score": 7.0,
  "security_score": 9.0,
  "performance_score": 8.0,
  "suggestions": "Improvement suggestions...",
  "created_at": "2024-01-01T12:00:00Z"
}
```

#### Statistics Response
```json
{
  "total_reviews": 25,
  "average_readability": 7.8,
  "average_maintainability": 7.2,
  "average_security": 8.1,
  "average_performance": 7.5,
  "file_types": {
    ".py": 10,
    ".js": 8,
    ".java": 4,
    ".cpp": 3
  }
}
```

## 🎯 Usage

### 1. Upload Code Files
- Navigate to the dashboard
- Drag and drop code files or click to browse
- Supported formats: `.py`, `.js`, `.ts`, `.jsx`, `.tsx`, `.java`, `.cpp`, `.c`, `.cs`, `.php`, `.rb`, `.go`, `.rs`, `.kt`, `.swift`

### 2. View Analysis Results
- Review scores for readability, maintainability, security, and performance
- Read detailed analysis reports
- Follow improvement suggestions

### 3. Track Progress
- View statistics dashboard
- Monitor trends over time
- Filter by file types

## 🔧 Configuration

### LLM Analysis Configuration

The system uses OpenAI's GPT-4 model with the following configuration:

```python
# In backend/services.py
response = client.chat.completions.create(
    model="gpt-4",
    messages=[...],
    max_tokens=2000,
    temperature=0.3
)
```

### Supported File Types

The system supports the following programming languages:

- **Python** (`.py`)
- **JavaScript** (`.js`)
- **TypeScript** (`.ts`)
- **React** (`.jsx`, `.tsx`)
- **Java** (`.java`)
- **C++** (`.cpp`)
- **C** (`.c`)
- **C#** (`.cs`)
- **PHP** (`.php`)
- **Ruby** (`.rb`)
- **Go** (`.go`)
- **Rust** (`.rs`)
- **Kotlin** (`.kt`)
- **Swift** (`.swift`)

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest tests/
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📊 Performance Considerations

- **File Size Limits**: Maximum file size of 10MB per upload
- **Rate Limiting**: API calls are limited to prevent abuse
- **Caching**: Review results are cached in the database
- **Async Processing**: File uploads and analysis are handled asynchronously

## 🔒 Security

- **Input Validation**: All file uploads are validated for type and size
- **API Key Protection**: OpenAI API keys are stored securely in environment variables
- **CORS Configuration**: Cross-origin requests are properly configured
- **File Sanitization**: Uploaded files are stored with UUID-based naming

## 🚀 Deployment

### Docker Deployment

```dockerfile
# Dockerfile example
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Environment Variables for Production

```env
OPENAI_API_KEY=your_production_api_key
# Database example options:
# SQLite
# DATABASE_URL=sqlite:///./code_reviews.db
# MySQL
# DATABASE_URL=mysql+pymysql://user:password@db-host:3306/dbname?charset=utf8mb4
SECRET_KEY=your_production_secret_key
DEBUG=False
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include error logs and steps to reproduce

## 🎥 Demo

Watch the demo video to see the Code Review Assistant in action:

[Demo Video Link](https://your-demo-video-link.com)

## 📈 Roadmap

- [ ] Support for additional programming languages
- [ ] Integration with Git repositories
- [ ] Team collaboration features
- [ ] Custom review templates
- [ ] Advanced analytics and reporting
- [ ] CI/CD integration
- [ ] Multi-LLM support (Claude, Gemini, etc.)

## 🙏 Acknowledgments

- OpenAI for providing the GPT-4 API
- FastAPI team for the excellent web framework
- React team for the powerful UI library
- Tailwind CSS for the utility-first CSS framework

---

**Built with ❤️ for the developer community**
