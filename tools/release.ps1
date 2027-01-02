# Подписанный файл для Google Play: powershell -ExecutionPolicy Bypass -File tools\release.ps1
# При первом запуске создаёт ключ. Ключ лежит вне репозитория, пароль нигде не сохраняется.
param([string]$Key = "$env:USERPROFILE\renshumondai-key\upload.jks", [string]$Out = "$env:USERPROFILE\Desktop")
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
if (-not $env:JAVA_HOME) { $env:JAVA_HOME = "$env:LOCALAPPDATA\Programs\jdk-21" }
$keytool = "$env:JAVA_HOME\bin\keytool.exe"
$given = [bool]$env:RELEASE_PASSWORD
function Read-Secret($text) {
    $s = Read-Host $text -AsSecureString
    $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
    try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}
try {
    $new = -not (Test-Path $Key)
    if (-not $given) {
        if ($new) { Write-Host "Ключа ещё нет, создаём: $Key"; Write-Host 'Придумайте пароль: от 8 символов, латинские буквы и цифры.' }
        $env:RELEASE_PASSWORD = Read-Secret 'Пароль'
        if ($new -and $env:RELEASE_PASSWORD -cne (Read-Secret 'Пароль ещё раз')) { throw 'Пароли не совпали.' }
    }
    if ($env:RELEASE_PASSWORD -notmatch '^[\x21-\x7e]{8,}$') { throw 'Пароль: от 8 символов, только латинские буквы, цифры и знаки, без пробелов.' }
    if ($new) {
        New-Item -ItemType Directory -Force (Split-Path $Key) | Out-Null
        & $keytool -genkeypair -keystore $Key -storetype PKCS12 -alias upload -keyalg RSA -keysize 4096 -validity 10000 -dname 'CN=renshumondai' -storepass:env RELEASE_PASSWORD -keypass:env RELEASE_PASSWORD
        if ($LASTEXITCODE) { throw 'Ключ не создан.' }
        Write-Host "Ключ создан. Сохраните копию файла $Key и пароль в надёжном месте."
    } else {
        & $keytool -list -keystore $Key -alias upload -storepass:env RELEASE_PASSWORD | Out-Null
        if ($LASTEXITCODE) { throw 'Пароль не подходит к ключу.' }
    }
    $env:RELEASE_KEYSTORE = $Key
    Push-Location $root
    try {
        & npm.cmd run app --silent; if ($LASTEXITCODE) { throw 'Не удалось подготовить файлы приложения.' }
        Set-Location android
        & .\gradlew.bat bundleRelease --no-daemon --console=plain -q; if ($LASTEXITCODE) { throw 'Сборка не удалась.' }
    } finally { Pop-Location }
    $v = Select-String -Path "$root\android\app\build.gradle" -Pattern 'versionCode (\d+)' | ForEach-Object { $_.Matches[0].Groups[1].Value }
    $aab = Join-Path $Out "renshumondai-$v.aab"
    Copy-Item "$root\android\app\build\outputs\bundle\release\app-release.aab" $aab -Force
    Write-Host "Готово: $aab"
} finally {
    Remove-Item Env:RELEASE_KEYSTORE -ErrorAction SilentlyContinue
    if (-not $given) { Remove-Item Env:RELEASE_PASSWORD -ErrorAction SilentlyContinue }
}
