#!/bin/bash

GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🚀 Запуск приложения...${NC}"

cleanup() {
    echo -e "\n${GREEN}⏹️  Остановка серверов...${NC}"
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit
}

trap cleanup SIGINT SIGTERM

echo -e "${GREEN} Запуск бэкенда на http://localhost:8000${NC}"
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

sleep 2

echo -e "${GREEN} Запуск фронтенда...${NC}"
cd ../frontend
npm run dev &
FRONTEND_PID=$!

wait