export interface PeerConnectionConfig {
  iceServers?: RTCIceServer[];
  onTrack?: (event: RTCTrackEvent) => void;
  onIceCandidate?: (candidate: RTCIceCandidate) => void;
  onConnectionStateChange?: (state: RTCPeerConnectionState) => void;
}

const DEFAULT_ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

/**
 * Creates and configures a WebRTC peer connection with ICE handling,
 * track management, and connection state tracking.
 */
export function createPeerConnection(config: PeerConnectionConfig = {}) {
  const rtcConfig: RTCConfiguration = {
    iceServers: config.iceServers ?? DEFAULT_ICE_SERVERS,
  };

  const pc = new RTCPeerConnection(rtcConfig);

  let connectionState: RTCPeerConnectionState = "new";

  pc.ontrack = (event: RTCTrackEvent) => {
    if (config.onTrack) {
      config.onTrack(event);
    }
  };

  pc.onicecandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate && config.onIceCandidate) {
      config.onIceCandidate(event.candidate);
    }
  };

  pc.onconnectionstatechange = () => {
    connectionState = pc.connectionState;
    if (config.onConnectionStateChange) {
      config.onConnectionStateChange(connectionState);
    }
  };

  function addTrack(track: MediaStreamTrack, ...streams: MediaStream[]): RTCRtpSender {
    return pc.addTrack(track, ...streams);
  }

  function removeTrack(sender: RTCRtpSender): void {
    pc.removeTrack(sender);
  }

  async function addIceCandidate(candidate: RTCIceCandidateInit): Promise<void> {
    await pc.addIceCandidate(new RTCIceCandidate(candidate));
  }

  async function createOffer(): Promise<RTCSessionDescriptionInit> {
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    return offer;
  }

  async function createAnswer(): Promise<RTCSessionDescriptionInit> {
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    return answer;
  }

  async function setRemoteDescription(description: RTCSessionDescriptionInit): Promise<void> {
    await pc.setRemoteDescription(new RTCSessionDescription(description));
  }

  function getConnectionState(): RTCPeerConnectionState {
    return connectionState;
  }

  function getSenders(): RTCRtpSender[] {
    return pc.getSenders();
  }

  function getReceivers(): RTCRtpReceiver[] {
    return pc.getReceivers();
  }

  function close(): void {
    pc.ontrack = null;
    pc.onicecandidate = null;
    pc.onconnectionstatechange = null;
    pc.close();
  }

  return {
    addTrack,
    removeTrack,
    addIceCandidate,
    createOffer,
    createAnswer,
    setRemoteDescription,
    getConnectionState,
    getSenders,
    getReceivers,
    close,
    get nativeConnection(): RTCPeerConnection {
      return pc;
    },
  };
}

export type PeerConnection = ReturnType<typeof createPeerConnection>;
