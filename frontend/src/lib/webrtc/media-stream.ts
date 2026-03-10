export interface MediaConstraints {
  audio?: boolean | MediaTrackConstraints;
  video?: boolean | MediaTrackConstraints;
}

export interface MediaDevice {
  deviceId: string;
  label: string;
  kind: MediaDeviceKind;
}

/**
 * Requests access to the user's camera and/or microphone.
 * Wraps navigator.mediaDevices.getUserMedia with sensible defaults.
 */
export async function getUserMedia(constraints: MediaConstraints = { audio: true, video: true }): Promise<MediaStream> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error("getUserMedia is not supported in this browser");
  }

  return navigator.mediaDevices.getUserMedia({
    audio: constraints.audio ?? true,
    video: constraints.video ?? true,
  });
}

/**
 * Requests screen sharing access using getDisplayMedia.
 * Returns a MediaStream containing the display capture.
 */
export async function getDisplayMedia(constraints?: DisplayMediaStreamOptions): Promise<MediaStream> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    throw new Error("getDisplayMedia is not supported in this browser");
  }

  return navigator.mediaDevices.getDisplayMedia(
    constraints ?? {
      video: true,
      audio: false,
    }
  );
}

/**
 * Toggles the audio tracks on a given media stream.
 * Returns the new enabled state.
 */
export function toggleAudio(stream: MediaStream): boolean {
  const audioTracks = stream.getAudioTracks();
  if (audioTracks.length === 0) {
    return false;
  }

  const newState = !audioTracks[0].enabled;
  for (const track of audioTracks) {
    track.enabled = newState;
  }
  return newState;
}

/**
 * Toggles the video tracks on a given media stream.
 * Returns the new enabled state.
 */
export function toggleVideo(stream: MediaStream): boolean {
  const videoTracks = stream.getVideoTracks();
  if (videoTracks.length === 0) {
    return false;
  }

  const newState = !videoTracks[0].enabled;
  for (const track of videoTracks) {
    track.enabled = newState;
  }
  return newState;
}

/**
 * Enumerates available media input and output devices.
 * Groups results by device kind for convenient access.
 */
export async function getDevices(): Promise<{
  audioInput: MediaDevice[];
  audioOutput: MediaDevice[];
  videoInput: MediaDevice[];
}> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
    throw new Error("enumerateDevices is not supported in this browser");
  }

  const devices = await navigator.mediaDevices.enumerateDevices();

  const audioInput: MediaDevice[] = [];
  const audioOutput: MediaDevice[] = [];
  const videoInput: MediaDevice[] = [];

  for (const device of devices) {
    const mapped: MediaDevice = {
      deviceId: device.deviceId,
      label: device.label || `${device.kind} (${device.deviceId.slice(0, 8)})`,
      kind: device.kind,
    };

    switch (device.kind) {
      case "audioinput":
        audioInput.push(mapped);
        break;
      case "audiooutput":
        audioOutput.push(mapped);
        break;
      case "videoinput":
        videoInput.push(mapped);
        break;
    }
  }

  return { audioInput, audioOutput, videoInput };
}

/**
 * Stops all tracks on a media stream and releases resources.
 */
export function stopAllTracks(stream: MediaStream): void {
  for (const track of stream.getTracks()) {
    track.stop();
  }
}
