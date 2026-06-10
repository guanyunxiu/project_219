import { useRef, useCallback, useEffect } from 'react'
import { useAudioStore } from '@/store/useAudioStore'

const FFT_SIZE = 256

export function useAudioAnalyzer() {
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaElementAudioSourceNode | MediaStreamAudioSourceNode | null>(null)
  const audioElementRef = useRef<HTMLAudioElement | null>(null)
  const micStreamRef = useRef<MediaStream | null>(null)
  const animFrameRef = useRef<number>(0)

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
    const bassEnd = Math.floor(binCount * 0.15)
    const midEnd = Math.floor(binCount * 0.5)

    let bassSum = 0
    let midSum = 0
    let trebleSum = 0

    for (let i = 0; i < bassEnd; i++) bassSum += freqData[i]
    for (let i = bassEnd; i < midEnd; i++) midSum += freqData[i]
    for (let i = midEnd; i < binCount; i++) trebleSum += freqData[i]

    const bass = bassEnd > 0 ? bassSum / bassEnd / 255 : 0
    const mid = (midEnd - bassEnd) > 0 ? midSum / (midEnd - bassEnd) / 255 : 0
    const treble = (binCount - midEnd) > 0 ? trebleSum / (binCount - midEnd) / 255 : 0

    store.getState().setAverageAmplitude(avg)
    store.getState().setBandAmplitudes({ bass, mid, treble })
    store.getState().setFrequencyData(freqData)
    store.getState().setTimeDomainData(timeData)

    animFrameRef.current = requestAnimationFrame(analyze)
  }, [store])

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
  }, [store])

  const loadFile = useCallback((file: File) => {
    const ctx = ensureContext()
    store.getState().setIsMicActive(false)

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop())
      micStreamRef.current = null
    }

    if (sourceRef.current) {
      sourceRef.current.disconnect()
      sourceRef.current = null
    }

    if (!audioElementRef.current) {
      audioElementRef.current = new Audio()
      audioElementRef.current.crossOrigin = 'anonymous'
    }

    const audio = audioElementRef.current
    audio.pause()

    const url = URL.createObjectURL(file)
    audio.src = url
    audio.volume = store.getState().volume

    if (!analyserRef.current) {
      analyserRef.current = ctx.createAnalyser()
      analyserRef.current.fftSize = FFT_SIZE
      analyserRef.current.smoothingTimeConstant = 0.8
    }

    const source = ctx.createMediaElementSource(audio)
    source.connect(analyserRef.current)
    analyserRef.current.connect(ctx.destination)
    sourceRef.current = source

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
  }, [ensureContext, startAnalyzing, stopAnalyzing, store])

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
    const micActive = store.getState().isMicActive

    if (micActive) {
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((t) => t.stop())
        micStreamRef.current = null
      }
      if (sourceRef.current) {
        sourceRef.current.disconnect()
        sourceRef.current = null
      }
      store.getState().setIsMicActive(false)
      stopAnalyzing()
      return
    }

    if (audioElementRef.current) {
      audioElementRef.current.pause()
      store.getState().setIsPlaying(false)
    }

    if (sourceRef.current) {
      sourceRef.current.disconnect()
      sourceRef.current = null
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      micStreamRef.current = stream

      if (!analyserRef.current) {
        analyserRef.current = ctx.createAnalyser()
        analyserRef.current.fftSize = FFT_SIZE
        analyserRef.current.smoothingTimeConstant = 0.8
      }

      const source = ctx.createMediaStreamSource(stream)
      source.connect(analyserRef.current)
      sourceRef.current = source

      store.getState().setIsMicActive(true)
      store.getState().setFileName('Microphone')
      startAnalyzing()
    } catch {
      console.error('Microphone access denied')
    }
  }, [ensureContext, startAnalyzing, stopAnalyzing, store])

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
