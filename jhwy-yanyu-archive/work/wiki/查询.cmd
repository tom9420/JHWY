@echo off
cd /d "%~dp0"
python -B query.py
if errorlevel 1 pause
