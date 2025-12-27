# Resume Generator Backend

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Run the server:
```bash
cd backend
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Resumes
- `POST /api/resumes` - Create resume
- `GET /api/resumes/{id}` - Get resume
- `PUT /api/resumes/{id}` - Update resume
- `DELETE /api/resumes/{id}` - Delete resume
- `GET /api/resumes` - List resumes
- `POST /api/resumes/{id}/enhance` - Enhance content
- `GET /api/resumes/{id}/export/pdf` - Export as PDF

### Comments
- `POST /api/resumes/{id}/comments` - Add comment
- `GET /api/resumes/{id}/comments` - Get comments
- `PUT /api/comments/{id}` - Update comment
- `DELETE /api/comments/{id}` - Delete comment
- `POST /api/comments/{id}/apply` - Apply comment

### Revisions
- `GET /api/resumes/{id}/revisions` - Get revision history
- `GET /api/revisions/{id}` - Get specific revision
- `POST /api/resumes/{id}/restore/{revision_id}` - Restore revision
