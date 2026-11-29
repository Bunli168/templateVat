/**
 * Plays a real recorded Krishna Bansuri meditation flute track (/audio/krishna-flute.mp3)
 * with smooth fade-in, fade-out, seamless looping, and volume control.
 */

class KrishnaFlutePlayer {
  constructor() {
    this.audio = null
    this.isPlaying = false
    this.targetVolume = 0.42
    this.fadeInterval = null
  }

  initAudio() {
    if (this.audio) return
    this.audio = new Audio('/audio/krishna-flute.mp3')
    this.audio.loop = true
    this.audio.preload = 'auto'
    this.audio.volume = 0
  }

  clearFade() {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval)
      this.fadeInterval = null
    }
  }

  fadeTo(goalVolume, durationMs = 900, onComplete = null) {
    if (!this.audio) return
    this.clearFade()
    const steps = 24
    const stepMs = durationMs / steps
    const startVol = this.audio.volume
    const diff = goalVolume - startVol
    let currentStep = 0

    this.fadeInterval = setInterval(() => {
      currentStep++
      const nextVol = startVol + (diff * currentStep) / steps
      this.audio.volume = Math.max(0, Math.min(1, nextVol))
      if (currentStep >= steps) {
        this.clearFade()
        this.audio.volume = Math.max(0, Math.min(1, goalVolume))
        if (onComplete) onComplete()
      }
    }, stepMs)
  }

  async start() {
    this.initAudio()
    if (this.isPlaying && !this.audio.paused) return true

    try {
      this.audio.volume = 0
      await this.audio.play()
      this.isPlaying = true
      this.fadeTo(this.targetVolume, 1200)
      return true
    } catch {
      this.isPlaying = false
      return false
    }
  }

  stop() {
    this.isPlaying = false
    if (!this.audio) return
    this.fadeTo(0, 450, () => {
      if (!this.isPlaying && this.audio) {
        this.audio.pause()
      }
    })
  }

  setVolume(val) {
    this.targetVolume = Math.max(0, Math.min(1, val))
    if (this.audio && this.isPlaying) {
      this.clearFade()
      this.audio.volume = this.targetVolume
    }
  }
}

export const khloyPlayer = new KrishnaFlutePlayer()
