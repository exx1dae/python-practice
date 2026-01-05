#!/bin/bash

# Цвета для вывода
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Запуск приложения...${NC}"

# Функция для очистки при выходе
cleanup() {
    echo -e "\n${GREEN}⏹️  Остановка серверов...${NC}"
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit
}

# Устанавливаем обработчик сигналов
trap cleanup SIGINT SIGTERM

# Запускаем бэкенд в фоне
echo -e "${GREEN} Запуск бэкенда на http://localhost:8000${NC}"
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Небольшая задержка перед запуском фронтенда
sleep 2

# Запускаем фронтенд
echo -e "${GREEN} Запуск фронтенда...${NC}"
cd ../frontend
npm run dev &
FRONTEND_PID=$!

# Ждем завершения
wait