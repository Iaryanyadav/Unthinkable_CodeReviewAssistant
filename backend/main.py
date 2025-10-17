from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
import os
import uuid
from datetime import datetime
from typing import List

from database import get_db, init_db
from models import CodeReview, CodeReviewCreate
from services import CodeReviewService
from config import settings

app = FastAPI(title="Code Review Assistant API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
@app.on_event("startup")
async def startup_event():
    init_db()

# Mount static files for uploaded code files
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

@app.get("/")
async def root():
    return {"message": "Code Review Assistant API", "version": "1.0.0"}

@app.post("/api/review", response_model=CodeReview)
async def create_code_review(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a code file and generate a review report
    """
    try:
        # Validate file type
        allowed_extensions = {'.py', '.js', '.ts', '.jsx', '.tsx', '.java', '.cpp', '.c', '.cs', '.php', '.rb', '.go', '.rs', '.kt', '.swift'}
        file_extension = os.path.splitext(file.filename)[1].lower()
        
        if file_extension not in allowed_extensions:
            raise HTTPException(
                status_code=400, 
                detail=f"File type {file_extension} not supported. Allowed types: {', '.join(allowed_extensions)}"
            )
        
        # Read file content
        content = await file.read()
        code_content = content.decode('utf-8')
        
        # Generate unique filename
        file_id = str(uuid.uuid4())
        filename = f"{file_id}_{file.filename}"
        file_path = os.path.join("uploads", filename)
        
        # Save file
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(code_content)
        
        # Create review using service
        review_service = CodeReviewService()
        review_data = await review_service.analyze_code(
            filename=file.filename,
            code_content=code_content,
            file_path=file_path
        )
        
        # Save to database
        db_review = CodeReviewCreate(
            filename=file.filename,
            file_path=file_path,
            code_content=code_content,
            review_report=review_data["review_report"],
            readability_score=review_data["readability_score"],
            maintainability_score=review_data["maintainability_score"],
            security_score=review_data["security_score"],
            performance_score=review_data["performance_score"],
            suggestions=review_data["suggestions"]
        )
        
        db_review_obj = CodeReview(**db_review.dict())
        db.add(db_review_obj)
        db.commit()
        db.refresh(db_review_obj)
        
        return db_review_obj
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")

@app.get("/api/reviews", response_model=List[CodeReview])
async def get_reviews(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    Get all code review reports
    """
    reviews = db.query(CodeReview).offset(skip).limit(limit).all()
    return reviews

@app.get("/api/reviews/{review_id}", response_model=CodeReview)
async def get_review(review_id: int, db: Session = Depends(get_db)):
    """
    Get a specific code review report by ID
    """
    review = db.query(CodeReview).filter(CodeReview.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    return review

@app.delete("/api/reviews/{review_id}")
async def delete_review(review_id: int, db: Session = Depends(get_db)):
    """
    Delete a code review report
    """
    review = db.query(CodeReview).filter(CodeReview.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    
    # Delete associated file
    if os.path.exists(review.file_path):
        os.remove(review.file_path)
    
    db.delete(review)
    db.commit()
    
    return {"message": "Review deleted successfully"}

@app.get("/api/stats")
async def get_stats(db: Session = Depends(get_db)):
    """
    Get statistics about reviews
    """
    total_reviews = db.query(CodeReview).count()
    
    if total_reviews == 0:
        return {
            "total_reviews": 0,
            "average_readability": 0,
            "average_maintainability": 0,
            "average_security": 0,
            "average_performance": 0,
            "file_types": {}
        }
    
    # Calculate averages
    reviews = db.query(CodeReview).all()
    avg_readability = sum(r.readability_score for r in reviews) / total_reviews
    avg_maintainability = sum(r.maintainability_score for r in reviews) / total_reviews
    avg_security = sum(r.security_score for r in reviews) / total_reviews
    avg_performance = sum(r.performance_score for r in reviews) / total_reviews
    
    # Count file types
    file_types = {}
    for review in reviews:
        ext = os.path.splitext(review.filename)[1].lower()
        file_types[ext] = file_types.get(ext, 0) + 1
    
    return {
        "total_reviews": total_reviews,
        "average_readability": round(avg_readability, 2),
        "average_maintainability": round(avg_maintainability, 2),
        "average_security": round(avg_security, 2),
        "average_performance": round(avg_performance, 2),
        "file_types": file_types
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
