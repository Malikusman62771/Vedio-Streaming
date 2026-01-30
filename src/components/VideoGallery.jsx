import { Play, Plus, Check, Clock, Star } from './Icons'

const VideoGallery = ({ setSelectedVideo, myList, addToMyList, removeFromMyList, searchTerm, selectedCategory }) => {
  const videos = [
    {
      id: '1',
      title: 'Mountain Adventure',
      description: 'Experience breathtaking mountain views and thrilling adventures',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      category: 'adventure',
      duration: '1:45:20',
      rating: 4.5
    },
    {
      id: '2',
      title: 'Comedy Night Special',
      description: 'Laugh out loud with the best comedians in the business',
      thumbnail: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      category: 'comedy',
      duration: '1:20:15',
      rating: 4.2
    },
    {
      id: '3',
      title: 'Mystery Thriller',
      description: 'A gripping thriller that will keep you on the edge of your seat',
      thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      category: 'thriller',
      duration: '2:05:45',
      rating: 4.7
    },
    {
      id: '4',
      title: 'Nature Documentary',
      description: 'Explore the wonders of the natural world',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      category: 'documentary',
      duration: '1:30:00',
      rating: 4.6
    },
    {
      id: '5',
      title: 'Sci-Fi Adventure',
      description: 'Journey through space and time in this epic sci-fi adventure',
      thumbnail: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      category: 'sci-fi',
      duration: '2:15:30',
      rating: 4.8
    },
    {
      id: '6',
      title: 'Horror Night',
      description: 'Get ready for spine-chilling horror that will haunt your dreams',
      thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      category: 'horror',
      duration: '1:50:20',
      rating: 4.1
    },
    {
      id: '7',
      title: 'Romantic Drama',
      description: 'A heartwarming story of love and relationships',
      thumbnail: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      category: 'drama',
      duration: '1:45:00',
      rating: 4.3
    },
    {
      id: '8',
      title: 'Action Packed',
      description: 'Non-stop action and adrenaline-pumping sequences',
      thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=225&fit=crop',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      category: 'action',
      duration: '2:00:15',
      rating: 4.6
    }
  ]

  const filteredVideos = videos.filter(video => {
    const q = searchTerm.toLowerCase()
    const matchesSearch = video.title.toLowerCase().includes(q) ||
                         video.description.toLowerCase().includes(q) ||
                         video.category.toLowerCase().includes(q)
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const isInMyList = (videoId) => myList.some(item => item.id === videoId)

  return (
    <section className="video-gallery" id="trending">
      <div className="gallery-header">
        <h2>Trending Videos</h2>
        <p>Discover the most popular content right now</p>
      </div>

      <div className="video-grid">
        {filteredVideos.map((video) => (
          <div key={video.id} className="video-card">
            <div className="video-thumbnail" onClick={() => setSelectedVideo(video)}>
              <img src={video.thumbnail} alt={video.title} />
              <div className="video-overlay">
                <Play className="play-icon" size={40} />
              </div>
              <div className="video-duration">
                <Clock size={16} />
                {video.duration}
              </div>
            </div>
            
            <div className="video-info">
              <h3 className="video-title">{video.title}</h3>
              <p className="video-description">{video.description}</p>
              
              <div className="video-meta">
                <span className="rating">
                  <Star size={14} />
                  {video.rating}
                </span>
                <span className="category">{video.category}</span>
              </div>
              
              <button
                className={`list-btn ${isInMyList(video.id) ? 'in-list' : ''}`}
                onClick={() => {
                  if (isInMyList(video.id)) {
                    removeFromMyList(video.id)
                  } else {
                    addToMyList(video)
                  }
                }}
              >
                {isInMyList(video.id) ? (
                  <>
                    <Check size={16} />
                    In My List
                  </>
                ) : (
                  <>
                    <Plus size={16} />
                    Add to List
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div className="no-results">
          <p>No videos found matching your search.</p>
        </div>
      )}
    </section>
  )
}

export default VideoGallery
