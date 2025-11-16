from fastapi import APIRouter

from . import examiner, health, progress, retrieval, supervisor, tutor

api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(tutor.router)
api_router.include_router(retrieval.router)
api_router.include_router(examiner.router)
api_router.include_router(supervisor.router)
api_router.include_router(progress.router)
