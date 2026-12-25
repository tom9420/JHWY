@echo off
setlocal EnableExtensions DisableDelayedExpansion
set "root=%~dp0work\orders"
for %%F in (Play.html Play-lingyue.html Play-yz.html Play-qz.html local\cache.js local\actors.js ..\..\demo\wangyou.css) do (
  if not exist "%root%\%%F" (
    echo Missing "%root%\%%F"
    echo Keep this launcher in the game folder with work and demo.
    pause
    exit /b 1
  )
)
for %%B in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe") do (
  if exist "%%~B" (
    start "" "%%~B" --new-window "%root%\Play.html"
    if not errorlevel 1 exit /b 0
  )
)
start "" "%root%\Play.html"
if errorlevel 1 (
  echo Open "%root%\Play.html" in Chrome or Edge.
  pause
  exit /b 1
)
