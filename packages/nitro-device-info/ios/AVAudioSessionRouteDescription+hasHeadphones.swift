internal import AVFAudio

extension AVAudioSessionRouteDescription {
  var hasHeadphones: Bool {
    let headphonePorts: Set<AVAudioSession.Port> = [.headphones, .bluetoothA2DP, .bluetoothHFP, .bluetoothLE]
    return outputs.contains { headphonePorts.contains($0.portType) }
  }
}
