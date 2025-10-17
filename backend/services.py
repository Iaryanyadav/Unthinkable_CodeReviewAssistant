import openai
from typing import Dict, Any
import re
from config import settings

class CodeReviewService:
    def __init__(self):
        if not settings.openai_api_key:
            raise ValueError("OpenAI API key not configured. Please set OPENAI_API_KEY environment variable.")
        
        openai.api_key = settings.openai_api_key
        self.client = openai.OpenAI(api_key=settings.openai_api_key)
    
    async def analyze_code(self, filename: str, code_content: str, file_path: str) -> Dict[str, Any]:
        """
        Analyze code using OpenAI API and return comprehensive review
        """
        try:
            # Determine file type
            file_extension = filename.split('.')[-1].lower()
            
            # Create comprehensive prompt for code review
            prompt = self._create_review_prompt(filename, code_content, file_extension)
            
            # Call OpenAI API
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {
                        "role": "system",
                        "content": "You are an expert code reviewer with extensive experience in software engineering best practices. Analyze the provided code thoroughly and provide detailed feedback on readability, maintainability, security, and performance."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                max_tokens=2000,
                temperature=0.3
            )
            
            review_content = response.choices[0].message.content
            
            # Extract scores and suggestions from the response
            scores = self._extract_scores(review_content)
            suggestions = self._extract_suggestions(review_content)
            
            return {
                "review_report": review_content,
                "readability_score": scores.get("readability", 7.0),
                "maintainability_score": scores.get("maintainability", 7.0),
                "security_score": scores.get("security", 8.0),
                "performance_score": scores.get("performance", 7.0),
                "suggestions": suggestions
            }
            
        except Exception as e:
            # Fallback response in case of API error
            return {
                "review_report": f"Error analyzing code: {str(e)}. Please check your OpenAI API key and try again.",
                "readability_score": 5.0,
                "maintainability_score": 5.0,
                "security_score": 5.0,
                "performance_score": 5.0,
                "suggestions": "Unable to generate suggestions due to API error."
            }
    
    def _create_review_prompt(self, filename: str, code_content: str, file_extension: str) -> str:
        """Create a comprehensive prompt for code review"""
        
        prompt = f"""
Review this {file_extension.upper()} code file named '{filename}' for readability, modularity, potential bugs, and best practices. Provide improvement suggestions.

Code to review:
```{file_extension}
{code_content}
```

Please provide a comprehensive analysis covering:

1. **Code Structure & Readability** (Rate 1-10):
   - Code organization and structure
   - Variable and function naming
   - Comments and documentation
   - Code formatting and style

2. **Maintainability** (Rate 1-10):
   - Modularity and separation of concerns
   - Code reusability
   - Complexity management
   - Dependencies and coupling

3. **Security** (Rate 1-10):
   - Input validation and sanitization
   - Authentication and authorization
   - Data protection and privacy
   - Common security vulnerabilities

4. **Performance** (Rate 1-10):
   - Algorithm efficiency
   - Resource usage
   - Memory management
   - Scalability considerations

5. **Specific Issues Found**:
   - List any bugs or potential issues
   - Highlight areas that need attention

6. **Improvement Suggestions**:
   - Concrete recommendations for improvement
   - Best practices to implement
   - Refactoring suggestions

Please format your response as follows:

**SCORES:**
Readability: X/10
Maintainability: X/10
Security: X/10
Performance: X/10

**ANALYSIS:**
[Detailed analysis here]

**SUGGESTIONS:**
[Specific improvement suggestions here]
"""
        return prompt
    
    def _extract_scores(self, review_content: str) -> Dict[str, float]:
        """Extract numerical scores from the review content"""
        scores = {}
        
        # Look for score patterns
        patterns = {
            "readability": r"Readability:\s*(\d+(?:\.\d+)?)/10",
            "maintainability": r"Maintainability:\s*(\d+(?:\.\d+)?)/10",
            "security": r"Security:\s*(\d+(?:\.\d+)?)/10",
            "performance": r"Performance:\s*(\d+(?:\.\d+)?)/10"
        }
        
        for key, pattern in patterns.items():
            match = re.search(pattern, review_content, re.IGNORECASE)
            if match:
                scores[key] = float(match.group(1))
            else:
                scores[key] = 7.0  # Default score
        
        return scores
    
    def _extract_suggestions(self, review_content: str) -> str:
        """Extract suggestions section from the review content"""
        # Look for suggestions section
        suggestions_match = re.search(
            r"SUGGESTIONS?:?\s*\n(.*?)(?:\n\n|\Z)", 
            review_content, 
            re.IGNORECASE | re.DOTALL
        )
        
        if suggestions_match:
            return suggestions_match.group(1).strip()
        else:
            # Fallback: extract the last part of the content
            lines = review_content.split('\n')
            suggestion_start = -1
            
            for i, line in enumerate(lines):
                if re.search(r"SUGGESTIONS?:?", line, re.IGNORECASE):
                    suggestion_start = i
                    break
            
            if suggestion_start >= 0:
                return '\n'.join(lines[suggestion_start:]).strip()
            else:
                return "No specific suggestions provided."
