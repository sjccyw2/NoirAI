param(
    [string]$OutputDirectory = 'assets/puppets/ArthurPendelton-v2/speech',
    [string]$Text = 'Please, believe me. I was in the library when the lights went out. Who opened the study door? I never saw his face.',
    [string]$Voice = 'Microsoft David Desktop'
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
Add-Type -ReferencedAssemblies System.Speech -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Speech.Synthesis;
using System.Speech.AudioFormat;
public class NoirSpeechCue { public double time; public double duration; public int id; }
public class NoirSpeechWord { public double time; public string text; public int start; public int length; }
public class NoirSpeechCapture {
    public List<NoirSpeechCue> cues = new List<NoirSpeechCue>();
    public List<NoirSpeechWord> words = new List<NoirSpeechWord>();
    public void Render(string text, string voice, string output) {
        using (var synth = new SpeechSynthesizer()) {
            synth.SelectVoice(voice); synth.Rate = -1;
            synth.VisemeReached += (sender, e) => cues.Add(new NoirSpeechCue { time=e.AudioPosition.TotalSeconds, duration=e.Duration.TotalSeconds, id=e.Viseme });
            synth.SpeakProgress += (sender, e) => words.Add(new NoirSpeechWord { time=e.AudioPosition.TotalSeconds, text=e.Text, start=e.CharacterPosition, length=e.CharacterCount });
            // Pin the output format: the desktop voice's implicit WAV format
            // can otherwise disagree with the format used by AudioPosition.
            synth.SetOutputToWaveFile(output, new SpeechAudioFormatInfo(16000, AudioBitsPerSample.Sixteen, AudioChannel.Mono)); synth.Speak(text);
        }
    }
}
'@
New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$speechOutput = (Resolve-Path -LiteralPath $OutputDirectory).Path
$capture = New-Object NoirSpeechCapture
$capture.Render($Text, $Voice, (Join-Path $speechOutput 'sample.wav'))
if ($capture.cues.Count -lt 2) { throw 'The selected local voice did not provide viseme timing.' }
$document = [ordered]@{
    schema='NOIR_SPEECH_V1'; text=$Text; audio='sample.wav'; voice=$Voice;
    timingSource='Windows System.Speech VisemeReached AudioPosition; same synthesis pass as WAV';
    cues=@($capture.cues | Sort-Object time); words=@($capture.words | Sort-Object time)
}
$json = $document | ConvertTo-Json -Depth 8
[IO.File]::WriteAllText((Join-Path $speechOutput 'sample.json'), $json, (New-Object Text.UTF8Encoding($false)))
Write-Output "Saved WAV and $($capture.cues.Count) timed visemes to $speechOutput"
