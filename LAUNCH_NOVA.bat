@echo off
if exist chatbot-ollama cd chatbot-ollama
start http://localhost:3000
npm start
pause
