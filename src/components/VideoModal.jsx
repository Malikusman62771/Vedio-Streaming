import { useState, useRef, useEffect } from 'react'
import { X, Play, Pause, Volume2, Maximize, SkipBack, SkipForward } from './Icons'

const VideoModal = ({ video, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const videoRef = useRef(null)
  const modalRef = useRef(null)

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    const handleTimeUpdate = () => setCurrentTime(videoElement.currentTime)
    const handleLoadedMetadata = () => setDuration(videoElement.duration)
    const handleEnded = () => setIsPlaying(false)

    videoElement.addEventListener('timeupdate', handleTimeUpdate)
    videoElement.addEventListener('loadedmetadata', handleLoadedMetadata)
    videoElement.addEventListener('ended', handleEnded)

    return () => {
      videoElement.removeEventListener('timeupdate', handleTimeUpdate)
      videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata)
      videoElement.removeEventListener('ended', handleEnded)
    }
  }, [])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const togglePlay = () => {
    const videoElement = videoRef.current
    if (videoElement) {
      if (isPlaying) {
        videoElement.pause()
      } else {
        videoElement.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleSeek = (e) => {
    const videoElement = videoRef.current
    const newTime = (e.target.value / 100) * duration
    if (videoElement) {
      videoElement.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const handleVolumeChange = (e) => {
    const videoElement = videoRef.current
    const newVolume = e.target.value / 100
    if (videoElement) {
      videoElement.volume = newVolume
      setVolume(newVolume)
    }
  }

  const toggleFullscreen = () => {
    const modalElement = modalRef.current
    if (!modalElement) return
    if (!document.fullscreenElement) {
      modalElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  const skip = (seconds) => {
    const videoElement = videoRef.current
    if (videoElement) {
      videoElement.currentTime = Math.max(0, Math.min(duration, currentTime + seconds))
    }
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="video-modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} ref={modalRef}>
        <div className="modal-header">
          <h3>{video.title}</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="video-container">
          <video
            ref={videoRef}
            src={video.videoUrl}
            className="video-player"
            onClick={togglePlay}
          />
        </div>

        <div className="video-controls">
          <div className="progress-bar">
            <input
              type="range"
              min="0"
              max="100"
              value={progressPercentage}
              onChange={handleSeek}
              className="progress-slider"
            />
            <div className="time-display">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="controls-row">
            <div className="left-controls">
              <button className="control-btn" onClick={() => skip(-10)}>
                <SkipBack size={20} />
              </button>
              <button className="control-btn play-btn" onClick={togglePlay}>
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <button className="control-btn" onClick={() => skip(10)}>
                <SkipForward size={20} />
              </button>
            </div>

            <div className="right-controls">
              <div className="volume-control">
                <Volume2 size={20} />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume * 100}
                  onChange={handleVolumeChange}
                  className="volume-slider"
                />
              </div>
              <button className="control-btn" onClick={toggleFullscreen}>
                <Maximize size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="video-info">
          <p>{video.description}</p>
          <div className="video-meta">
            <span className="category">{video.category}</span>
            <span className="duration">⏱️ {video.duration}</span>
            <span className="rating">⭐ {video.rating}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoModal
