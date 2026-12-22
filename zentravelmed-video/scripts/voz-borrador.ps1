# Draft voice: Windows' own es-MX voice (Raul). Reads UTF-8 JSON scenes, writes escena-N.wav + words-N.json.
param([string]$Json, [string]$Out)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]
$gen = [System.WindowsRuntimeSystemExtensions].GetMethods() | ? { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | select -First 1
function Wait-Op($op, $type) { $t = $gen.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait() | Out-Null; $t.Result }
$s = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$s.Voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | ? { $_.DisplayName -like '*Raul*' } | select -First 1
if (-not $s.Voice) { throw 'No esta la voz Raul' }
$s.Options.IncludeWordBoundaryMetadata = $true
$cfg = [IO.File]::ReadAllText($Json, [Text.Encoding]::UTF8) | ConvertFrom-Json
$n = 0
foreach ($e in $cfg.escenas) {
  $n++
  $st = Wait-Op ($s.SynthesizeTextToStreamAsync($e.texto)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
  $words = @($st.TimedMetadataTracks[0].Cues | % { @{ a = $_.StartPositionInInput; b = $_.EndPositionInInput; t = $_.StartTime.TotalSeconds } })
  $r = New-Object Windows.Storage.Streams.DataReader($st.GetInputStreamAt(0))
  $null = Wait-Op ($r.LoadAsync([uint32]$st.Size)) ([uint32])
  $b = New-Object byte[] ([int]$st.Size); $r.ReadBytes($b)
  [IO.File]::WriteAllBytes("$Out\escena-$n.wav", $b)
  [IO.File]::WriteAllText("$Out\words-$n.json", (ConvertTo-Json $words -Compress))
  "$n $($words.Count) palabras"
}
