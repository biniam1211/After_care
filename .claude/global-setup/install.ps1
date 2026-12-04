<#
  Installs every skill from the After_care repo into your personal Claude Code
  skills folder (~/.claude/skills), adds the optional content-business pack,
  turns on "pick skills automatically" in your global CLAUDE.md, and builds
  upload zips for Claude Chat on your Desktop.

  Run it again any time to update. Usage (PowerShell):
    irm https://raw.githubusercontent.com/biniam1211/After_care/claude/peaceful-bell-tm5u88/.claude/global-setup/install.ps1 -OutFile $env:TEMP\install-skills.ps1
    powershell -ExecutionPolicy Bypass -File $env:TEMP\install-skills.ps1 [-SkipContentPack]
#>
param(
  [switch]$SkipContentPack,
  [string]$Branch = 'claude/peaceful-bell-tm5u88'
)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$utf8 = New-Object System.Text.UTF8Encoding $false
$claude = Join-Path $HOME '.claude'
$skills = Join-Path $claude 'skills'
$work = Join-Path $env:TEMP 'claude-skills-install'
if (Test-Path $work) { Remove-Item -Recurse -Force $work }
New-Item -ItemType Directory -Force $work, $skills | Out-Null

function Install-SkillFolder($from) {
  $dest = Join-Path $skills $from.Name
  if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
  Copy-Item -Recurse $from.FullName $dest
  return $dest
}

# 1. Main skills (690 + skill-router) from GitHub
Write-Host '1/4  Downloading skills from GitHub...'
git clone -q --depth 1 -b $Branch https://github.com/biniam1211/After_care.git (Join-Path $work 'repo')
if ($LASTEXITCODE -ne 0) { throw 'git clone failed. Is Git installed? (winget install Git.Git)' }
$src = Join-Path $work 'repo\.claude\skills'
$main = Get-ChildItem $src -Directory
foreach ($d in $main) { Install-SkillFolder $d | Out-Null }
Copy-Item (Join-Path $src 'SOURCES.md') (Join-Path $skills 'SOURCES.md') -Force
Write-Host "     $($main.Count) skills installed."

# 2. Content-business pack (Google Drive bundle). All of it is set to manual-only;
#    skill-router knows about it. Skips names that clash with better official skills.
if (-not $SkipContentPack) {
  Write-Host '2/4  Downloading the content-business pack...'
  $zip = Join-Path $work 'content.zip'
  Invoke-WebRequest -UseBasicParsing -OutFile $zip `
    'https://drive.usercontent.google.com/download?id=1q58TUAIKdWIPqmMW5QDsC0Etw_d7y7tA&export=download&confirm=t'
  Expand-Archive $zip -DestinationPath (Join-Path $work 'content') -Force
  $clash = 'claude-api', 'mcp-builder', 'skill-creator'
  $pack = Get-ChildItem (Join-Path $work 'content\skills') -Directory | Where-Object { $clash -notcontains $_.Name }
  $openFm = [regex]'^\s*---\r?\n'
  $plainDesc = [regex]'(?m)^description:[ \t]*(?!["''>|])(\S.*)$'
  foreach ($d in $pack) {
    $name = $d.Name
    $md = Join-Path (Install-SkillFolder $d) 'SKILL.md'
    $text = [IO.File]::ReadAllText($md)
    if ($text.TrimStart().StartsWith('---')) {
      if ($text -notmatch '(?m)^disable-model-invocation:') {
        $text = $openFm.Replace($text, "---`ndisable-model-invocation: true`n", 1)
      }
      # Quote plain descriptions: an unquoted ": " inside one breaks the YAML header.
      $text = $plainDesc.Replace($text, { param($m) 'description: "' + ($m.Groups[1].Value.Trim() -replace '["\\]', "'") + '"' }, 1)
    } else {
      $first = $text -split "`r?`n" | Where-Object { $_.Trim() -and -not $_.TrimStart().StartsWith('#') } | Select-Object -First 1
      $desc = ("$first".Trim() -replace '["\\]', "'")
      $text = "---`nname: $name`ndescription: `"$desc`"`ndisable-model-invocation: true`n---`n`n" + $text
    }
    [IO.File]::WriteAllText($md, $text, $utf8)
  }
  Write-Host "     $($pack.Count) content skills installed (manual-only)."
} else {
  Write-Host '2/4  Skipped the content-business pack.'
}

# 3. Global CLAUDE.md: tell Claude to pick skills on its own
Write-Host '3/4  Updating your global CLAUDE.md...'
$cm = Join-Path $claude 'CLAUDE.md'
$block = [IO.File]::ReadAllText((Join-Path $work 'repo\.claude\global-setup\CLAUDE-skills.md'))
$existing = if (Test-Path $cm) { [IO.File]::ReadAllText($cm) } else { '' }
$marker = [regex]'(?s)<!-- skills-autopilot:start -->.*?<!-- skills-autopilot:end -->\r?\n?'
if ($marker.IsMatch($existing)) {
  $existing = $marker.Replace($existing, { param($m) $block }, 1)
} else {
  $existing = ($existing.TrimEnd() + "`n`n" + $block).TrimStart()
}
[IO.File]::WriteAllText($cm, $existing, $utf8)

# 4. Zips for Claude Chat (claude.ai): upload these one by one in Settings
Write-Host '4/4  Building Claude Chat upload zips...'
$chat = Join-Path ([Environment]::GetFolderPath('Desktop')) 'claude-chat-skills'
New-Item -ItemType Directory -Force $chat | Out-Null
$chatSkills = 'brainstorming', 'writing-plans', 'grilling', 'systematic-debugging', 'code-review-and-quality',
  'frontend-design', 'diagram-design', 'research', 'doc-coauthoring', 'article-writing', 'copywriting',
  'copy-editing', 'content-strategy', 'social', 'emails', 'cold-email', 'seo-audit', 'ai-seo', 'cro',
  'launch', 'pricing', 'validate-idea', 'competitor-analysis', 'gtm-strategy', 'create-prd', 'user-stories'
foreach ($n in $chatSkills) {
  $z = Join-Path $chat "$n.zip"
  if (Test-Path $z) { Remove-Item $z }
  Compress-Archive -Path (Join-Path $skills $n) -DestinationPath $z
}

Remove-Item -Recurse -Force $work
$total = (Get-ChildItem $skills -Directory).Count
Write-Host ''
Write-Host "Done. $total skills in $skills"
Write-Host "Claude Chat zips: $chat"
Write-Host 'Restart Claude Code to load them.'
