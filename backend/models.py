from pydantic import BaseModel, ConfigDict, Field


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class CandidateProfile(StrictModel):
    name: str
    full_name: str
    headline: str
    summary: str
    location: str
    contact: dict[str, str]
    education: list[dict]
    skills: list[str]
    skill_categories: dict[str, list[str]]
    projects: list[dict]
    experience: list[dict] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)
    achievements: list[str] = Field(default_factory=list)
    social_links: dict[str, str] = Field(default_factory=dict)


class ChatRequest(StrictModel):
    session_id: str
    question: str


class ChatResponse(StrictModel):
    answer: str
    session_id: str


class MatchRequest(StrictModel):
    job_description: str


class MatchAnalysis(StrictModel):
    match_score: int = Field(ge=0, le=100)
    matching_skills: list[str]
    missing_skills: list[str]
    recommendation: str


class ClearResponse(StrictModel):
    message: str