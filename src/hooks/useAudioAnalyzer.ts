import { useRef, useCallback, useEffect } from 'react'
import { useAudioStore } from '@/store/useAudioStore'

const FFT_SIZE = 1024

const BEAT_THRESHOLD = 0.35
const BEAT_COOLDOWN = 180

export function useAudioAnalyzer() {
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null)
  const streamSourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const audioElementRef = useRef<HTMLAudioElement | null>(null)
  const micStreamRef = useRef<MediaStream | null>(null)
  const animFrameRef = useRef<number>(0)
  const prevBassEnergyRef = useRef<number>(0)
  const lastBeatTimeRef = useRef<number>(0)

  const store = useAudioStore

  const ensureContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext()
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume()
    }
    return audioContextRef.current
  }, [])

  const ensureAnalyser = useCallback(() => {
    if (!analyserRef.current) {
      const ctx = ensureContext()
      analyserRef.current = ctx.createAnalyser()
      analyserRef.current.fftSize = FFT_SIZE
      analyserRef.current.smoothingTimeConstant = 0.8
    }
    return analyserRef.current
  }, [ensureContext])

  const detectBeat = useCallback((bass: number, now: number) => {
    const delta = bass - prevBassEnergyRef.current
    prevBassEnergyRef.current = bass
    if (delta > BEAT_THRESHOLD && bass > 0.3 && (now - lastBeatTimeRef.current) > BEAT_COOLDOWN) {
      lastBeatTimeRef.current = now
      return true
    }
    return false
  }, [])

  const getDominantFrequency = useCallback((freqData: Uint8Array): number => {
    let maxVal = 0
    let maxIdx = 0
    for (let i = 1; i < freqData.length; i++) {
      if (freqData[i] > maxVal) {
        maxVal = freqData[i]
        maxIdx = i
      }
    }
    return maxIdx / freqData.length
  }, [])

  const analyze = useCallback(() => {
    const analyser = analyserRef.current
    if (!analyser) return

    const freqData = new Uint8Array(analyser.frequencyBinCount)
    const timeData = new Uint8Array(analyser.fftSize)
    analyser.getByteFrequencyData(freqData)
    analyser.getByteTimeDomainData(timeData)

    let sum = 0
    for (let i = 0; i < freqData.length; i++) {
      sum += freqData[i]
    }
    const avg = sum / freqData.length / 255

    const binCount = freqData.length
    const bassEnd = Math.floor(binCount * 0.08)
    const midEnd = Math.floor(binCount * 0.35)
    const trebleEnd = Math.floor(binCount * 0.7)

    let bassSum = 0
    let midSum = 0
    let trebleSum = 0

    for (let i = 0; i < bassEnd; i++) bassSum += freqData[i]
    for (let i = bassEnd; i < midEnd; i++) midSum += freqData[i]
    for (let i = midEnd; i < trebleEnd; i++) trebleSum += freqData[i]

    const bass = bassEnd > 0 ? bassSum / bassEnd / 255 : 0
    const mid = (midEnd - bassEnd) > 0 ? midSum / (midEnd - bassEnd) / 255 : 0
    const treble = (trebleEnd - midEnd) > 0 ? trebleSum / (trebleEnd - midEnd) / 255 : 0

    const now = performance.now()
    const isBeat = detectBeat(bass, now)
    const dominantFreq = getDominantFrequency(freqData)

    store.getState().setAverageAmplitude(avg)
    store.getState().setBandAmplitudes({ bass, mid, treble })
    store.getState().setFrequencyData(freqData)
    store.getState().setTimeDomainData(timeData)
    store.getState().setBeat(isBeat)
    store.getState().setDominantFrequency(dominantFreq)

    animFrameRef.current = requestAnimationFrame(analyze)
  }, [store, detectBeat, getDominantFrequency])

  const startAnalyzing = useCallback(() => {
    cancelAnimationFrame(animFrameRef.current)
    animFrameRef.current = requestAnimationFrame(analyze)
  }, [analyze])

  const stopAnalyzing = useCallback(() => {
    cancelAnimationFrame(animFrameRef.current)
    store.getState().setAverageAmplitude(0)
    store.getState().setBandAmplitudes({ bass: 0, mid: 0, treble: 0 })
    store.getState().setFrequencyData(new Uint8Array(0))
    store.getState().setTimeDomainData(new Uint8Array(0))
    store.getState().setBeat(false)
    store.getState().setDominantFrequency(0)
  }, [store])

  const disconnectMic = useCallback(() => {
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop())
      micStreamRef.current = null
    }
    if (streamSourceRef.current) {
      streamSourceRef.current.disconnect()
      streamSourceRef.current = null
    }
  }, [])

  const disconnectFile = useCallback(() => {
    if (mediaSourceRef.current) {
      mediaSourceRef.current.disconnect()
    }
    if (analyserRef.current) {
      analyserRef.current.disconnect()
    }
  }, [])

  const loadFile = useCallback((file: File) => {
    const ctx = ensureContext()
    const analyser = ensureAnalyser()

    disconnectMic()
    store.getState().setIsMicActive(false)

    if (!audioElementRef.current) {
      audioElementRef.current = new Audio()
      audioElementRef.current.crossOrigin = 'anonymous'
    }

    const audio = audioElementRef.current
    audio.pause()

    const url = URL.createObjectURL(file)
    audio.src = url
    audio.volume = store.getState().volume

    if (!mediaSourceRef.current) {
      mediaSourceRef.current = ctx.createMediaElementSource(audio)
    }

    mediaSourceRef.current.disconnect()
    analyser.disconnect()
    mediaSourceRef.current.connect(analyser)
    analyser.connect(ctx.destination)

    audio.onloadedmetadata = () => {
      store.getState().setDuration(audio.duration)
    }

    audio.ontimeupdate = () => {
      store.getState().setCurrentTime(audio.currentTime)
    }

    audio.onended = () => {
      store.getState().setIsPlaying(false)
      stopAnalyzing()
    }

    store.getState().setFileName(file.name)
    store.getState().setCurrentTime(0)

    audio.play().then(() => {
      store.getState().setIsPlaying(true)
      startAnalyzing()
    })
  }, [ensureContext, ensureAnalyser, disconnectMic, startAnalyzing, stopAnalyzing, store])

  const togglePlay = useCallback(() => {
    const audio = audioElementRef.current
    if (!audio) return
    const playing = store.getState().isPlaying

    if (playing) {
      audio.pause()
      store.getState().setIsPlaying(false)
      stopAnalyzing()
    } else {
      const ctx = ensureContext()
      if (ctx.state === 'suspended') ctx.resume()
      audio.play().then(() => {
        store.getState().setIsPlaying(true)
        startAnalyzing()
      })
    }
  }, [ensureContext, startAnalyzing, stopAnalyzing, store])

  const seek = useCallback((time: number) => {
    const audio = audioElementRef.current
    if (!audio) return
    audio.currentTime = time
    store.getState().setCurrentTime(time)
  }, [store])

  const setVolume = useCallback((v: number) => {
    if (audioElementRef.current) {
      audioElementRef.current.volume = v
    }
    store.getState().setVolume(v)
  }, [store])

  const toggleMic = useCallback(async () => {
    const ctx = ensureContext()
    const analyser = ensureAnalyser()
    const micActive = store.getState().isMicActive

    if (micActive) {
      disconnectMic()
      store.getState().setIsMicActive(false)
      stopAnalyzing()
      return
    }

    if (audioElementRef.current) {
      audioElementRef.current.pause()
      store.getState().setIsPlaying(false)
    }

    disconnectFile()

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      micStreamRef.current = stream

      const source = ctx.createMediaStreamSource(stream)
      source.connect(analyser)

      streamSourceRef.current = source

      store.getState().setIsMicActive(true)
      store.getState().setFileName('Microphone')
      startAnalyzing()
    } catch {
      console.error('Microphone access denied')
    }
  }, [ensureContext, ensureAnalyser, disconnectFile, startAnalyzing, stopAnalyzing, store])

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animFrameRef.current)
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((t) => t.stop())
      }
      if (audioElementRef.current) {
        audioElementRef.current.pause()
      }
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  return { loadFile, togglePlay, seek, setVolume, toggleMic }
}
