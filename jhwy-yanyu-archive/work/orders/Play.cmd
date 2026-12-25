@echo off
cd /d "%~dp0..\.."
node work\orders\serve.cjs
if errorlevel 1 pause
