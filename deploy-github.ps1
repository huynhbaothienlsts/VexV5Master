[CmdletBinding()]
param(
    [string]$Repository = "https://github.com/huynhbaothienlsts/VexV5Master.git",
    [string]$Branch = "main"
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

function Write-Step([string]$Message) {
    Write-Host "`n==> $Message" -ForegroundColor Cyan
}

function Require-Command([string]$Name, [string]$InstallHint) {
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "Command '$Name' was not found. $InstallHint"
    }
}

try {
    Set-Location -LiteralPath $PSScriptRoot

    Write-Step "Checking required tools"
    Require-Command "git" "Install Git for Windows from https://git-scm.com/download/win"
    Require-Command "node" "Install Node.js LTS from https://nodejs.org/"
    Require-Command "npm" "npm is included with Node.js LTS."

    Write-Host "Git:  $(& git --version)"
    Write-Host "Node: $(& node --version)"
    Write-Host "npm:  $(& npm --version)"

    Write-Step "Installing dependencies"
    & npm install
    if ($LASTEXITCODE -ne 0) { throw "npm install failed." }

    Write-Step "Running unit tests"
    & npm run test
    if ($LASTEXITCODE -ne 0) { throw "Unit tests failed. Source was not pushed." }

    Write-Step "Building the production site"
    if (Test-Path -LiteralPath ".\dist") {
        Write-Host "Removing the previous build..."
        for ($attempt = 1; $attempt -le 3; $attempt++) {
            try {
                Remove-Item -LiteralPath ".\dist" -Recurse -Force
                break
            }
            catch {
                if ($attempt -eq 3) {
                    throw "Cannot remove the dist folder. Close File Explorer, browser tabs, or other programs using dist, then run this script again."
                }
                Start-Sleep -Seconds 2
            }
        }
    }

    & npm run build
    if ($LASTEXITCODE -ne 0) { throw "Production build failed. Source was not pushed." }

    Write-Step "Preparing the Git repository"
    $validGitRepository = (
        (Test-Path -LiteralPath ".git\HEAD" -PathType Leaf) -and
        (Test-Path -LiteralPath ".git\config" -PathType Leaf)
    )

    if (-not $validGitRepository) {
        if (Test-Path -LiteralPath ".git") {
            $backupName = ".git.invalid-{0}" -f (Get-Date -Format "yyyyMMdd-HHmmss")
            Write-Host "The existing .git folder is invalid. Moving it to $backupName for recovery." -ForegroundColor Yellow
            Move-Item -LiteralPath ".git" -Destination $backupName
        }
        & git init -b $Branch
        if ($LASTEXITCODE -ne 0) { throw "Could not initialize the Git repository." }
    }

    $currentName = & git config --get user.name
    $currentEmail = & git config --get user.email
    if ([string]::IsNullOrWhiteSpace($currentName)) {
        & git config user.name "Huynh Bao Thien"
    }
    if ([string]::IsNullOrWhiteSpace($currentEmail)) {
        & git config user.email "thienhb@g.lsts.edu.vn"
    }

    $remoteNames = @(& git remote)
    if ($remoteNames -contains "origin") {
        $origin = & git remote get-url origin
        if ($origin -ne $Repository) {
            Write-Host "Updating remote origin: $Repository"
            & git remote set-url origin $Repository
        }
    }
    else {
        & git remote add origin $Repository
    }

    Write-Step "Creating a commit"
    & git add --all
    if ($LASTEXITCODE -ne 0) { throw "git add failed." }

    & git diff --cached --quiet
    if ($LASTEXITCODE -eq 0) {
        Write-Host "There are no new changes to commit." -ForegroundColor Yellow
    }
    else {
        & git commit -m "Launch VEX V5 MASTER learning platform"
        if ($LASTEXITCODE -ne 0) { throw "git commit failed." }
    }

    Write-Step "Pushing to GitHub"
    Write-Host "If Git requests authentication, complete the GitHub sign-in window in your browser." -ForegroundColor Yellow
    & git push --set-upstream origin $Branch
    if ($LASTEXITCODE -ne 0) {
        throw "Push failed. Check repository write access and Git Credential Manager authentication."
    }

    Write-Step "Deployment source push completed"
    Write-Host "Repository: https://github.com/huynhbaothienlsts/VexV5Master" -ForegroundColor Green
    Write-Host "Actions:    https://github.com/huynhbaothienlsts/VexV5Master/actions" -ForegroundColor Green
    Write-Host "Pages URL:  https://huynhbaothienlsts.github.io/VexV5Master/" -ForegroundColor Green
    Write-Host "If Pages is not enabled, select Settings > Pages > Source > GitHub Actions."
}
catch {
    Write-Host "`nDEPLOY FAILED: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Copy the error output and send it to Codex for the next fix."
    exit 1
}
