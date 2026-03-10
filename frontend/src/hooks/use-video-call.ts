"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface Participant {
  id: string;
  name: string;
  avatar: string;
  isMuted: boolean;
  isCameraOn: boolean;
  isScreenSharing: boolean;
}

interface UseVideoCallReturn {
  participants: Participant[];
  localStream: MediaStream | null;
  isCameraOn: boolean;
  isMicOn: boolean;
  toggleCamera: () => void;
  toggleMic: () => void;
  startScreenShare: () => Promise<void>;
  stopScreenShare: () => void;
  endCall: () => void;
  isScreenSharing: boolean;
}

const MOCK_PARTICIPANTS: Participant[] = [
  {
    id: "usr_001",
    name: "Alex Johnson",
    avatar: "/avatars/alex.png",
    isMuted: false,
    isCameraOn: true,
    isScreenSharing: false,
  },
  {
    id: "cust_001",
    name: "Sarah Chen",
    avatar: "/avatars/sarah.png",
    isMuted: false,
    isCameraOn: true,
    isScreenSharing: false,
  },
];

export function useVideoCall(): UseVideoCallReturn {
  const [participants, setParticipants] = useState<Participant[]>(MOCK_PARTICIPANTS);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const localStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup: stop all tracks on unmount
      localStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const toggleCamera = useCallback(() => {
    setIsCameraOn((prev) => {
      const next = !prev;
      setParticipants((p) =>
        p.map((part) =>
          part.id === "usr_001" ? { ...part, isCameraOn: next } : part
        )
      );
      // Toggle video tracks if we have a real stream
      localStreamRef.current
        ?.getVideoTracks()
        .forEach((track) => {
          track.enabled = next;
        });
      return next;
    });
  }, []);

  const toggleMic = useCallback(() => {
    setIsMicOn((prev) => {
      const next = !prev;
      setParticipants((p) =>
        p.map((part) =>
          part.id === "usr_001" ? { ...part, isMuted: !next } : part
        )
      );
      localStreamRef.current
        ?.getAudioTracks()
        .forEach((track) => {
          track.enabled = next;
        });
      return next;
    });
  }, []);

  const startScreenShare = useCallback(async () => {
    // Mock: in real implementation would call navigator.mediaDevices.getDisplayMedia
    setIsScreenSharing(true);
    setParticipants((p) =>
      p.map((part) =>
        part.id === "usr_001" ? { ...part, isScreenSharing: true } : part
      )
    );
  }, []);

  const stopScreenShare = useCallback(() => {
    setIsScreenSharing(false);
    setParticipants((p) =>
      p.map((part) =>
        part.id === "usr_001" ? { ...part, isScreenSharing: false } : part
      )
    );
  }, []);

  const endCall = useCallback(() => {
    localStreamRef.current?.getTracks().forEach((track) => track.stop());
    localStreamRef.current = null;
    setParticipants([]);
    setIsCameraOn(false);
    setIsMicOn(false);
    setIsScreenSharing(false);
  }, []);

  return {
    participants,
    localStream: localStreamRef.current,
    isCameraOn,
    isMicOn,
    toggleCamera,
    toggleMic,
    startScreenShare,
    stopScreenShare,
    endCall,
    isScreenSharing,
  };
}
