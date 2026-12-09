@echo off
rem Opens the Weathering Thoughts lesson with sound allowed on open.
rem Uses a separate browser profile so the setting always applies,
rem even when Chrome or Edge is already open.
setlocal
set "LESSON=%~dp0index.html"
set "PROFILE=%LOCALAPPDATA%\UlipsuLessonBrowser"
set "FLAGS=--autoplay-policy=no-user-gesture-required --user-data-dir="%PROFILE%" --no-first-run --no-default-browser-check --start-maximized"

set "BROWSER="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "BROWSER=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined BROWSER if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "BROWSER=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined BROWSER if exist "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" set "BROWSER=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
if not defined BROWSER if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" set "BROWSER=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not defined BROWSER if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" set "BROWSER=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"

if not defined BROWSER (
  echo Could not find Google Chrome or Microsoft Edge on this computer.
  pause
  exit /b 1
)

start "" "%BROWSER%" %FLAGS% "%LESSON%"
endlocal
