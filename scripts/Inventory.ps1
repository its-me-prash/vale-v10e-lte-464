# Requires Android Platform Tools in PATH and one authorized USB tablet.
$ErrorActionPreference = 'Stop'
$adb = (Get-Command adb.exe -CommandType Application).Source
function Read-TabletValue([string[]]$Arguments) {
    $value = & $adb -d @Arguments
    $absent = $LASTEXITCODE -eq 1 -and $Arguments[2] -eq 'has-feature' -and $value -ceq 'false'
    if ($LASTEXITCODE -ne 0 -and !$absent) { throw 'Check USB connection and authorization.' }
    return ($value -join ' ').Trim()
}
if ((Read-TabletValue @('get-state')) -ne 'device') { throw 'USB unavailable' }
$model = Read-TabletValue @('shell','getprop','ro.product.model')
if ($model -notmatch 'V10E') { throw 'Expected a V10E tablet.' }
$info = [ordered]@{model=$model}
foreach ($key in @('ro.product.device','ro.product.board','ro.soc.model',
    'ro.build.display.id','ro.build.version.sdk','ro.build.version.security_patch',
    'ro.fota.version','ro.boot.flash.locked','ro.treble.enabled','ro.virtual_ab.enabled')) {
    $info[$key] = Read-TabletValue @('shell','getprop',$key)
}
foreach ($feature in @('android.hardware.telephony.euicc','android.hardware.se.omapi.uicc')) {
    $info[$feature] = Read-TabletValue @('shell','pm','has-feature',$feature)
}
$info | ConvertTo-Json
