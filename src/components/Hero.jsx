import { Play, Info } from './Icons'

const Hero = ({ onPlay }) => {
  const featuredVideo = {
    id: 'featured-1',
    title: 'Epic Adventure: The Lost Kingdom',
    description: 'Join an epic journey through mysterious lands and discover ancient secrets in this breathtaking adventure.',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1280&h=720&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    category: 'action',
    duration: '2:15:30',
    rating: 4.8
  }

  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <img src={featuredVideo.thumbnail} alt={featuredVideo.title} />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">{featuredVideo.title}</h1>
          <p className="hero-description">{featuredVideo.description}</p>
          
          <div className="hero-meta">
            <span className="rating">⭐ {featuredVideo.rating}</span>
            <span className="duration">⏱️ {featuredVideo.duration}</span>
            <span className="category">{featuredVideo.category.toUpperCase()}</span>
          </div>
        </div>
        
        <div className="hero-buttons">
          <button
            className="btn-primary"
            onClick={() => {
              if (onPlay) onPlay(featuredVideo)
            }}
          >
            <Play size={20} />
            Play Now
          </button>
          <button className="btn-secondary">
            <Info size={20} />
            More Info
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
