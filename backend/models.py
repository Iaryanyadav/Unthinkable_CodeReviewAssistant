from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CodeReviewBase(BaseModel):
    filename: str
    file_path: str
    code_content: str
    review_report: str
    readability_score: float
    maintainability_score: float
    security_score: float
    performance_score: float
    suggestions: str

class CodeReviewCreate(CodeReviewBase):
    pass

class CodeReview(CodeReviewBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class ReviewStats(BaseModel):
    total_reviews: int
    average_readability: float
    average_maintainability: float
    average_security: float
    average_performance: float
    file_types: dict
