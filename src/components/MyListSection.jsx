import { Play, Trash2, Bookmark } from './Icons'

const MyListSection = ({ myList, onPlay, onRemove }) => {
  return (
    <section className="my-list" id="mylist">
      <div className="gallery-header">
        <h2>My List</h2>
        <p>Your saved videos to watch later</p>
      </div>

      {myList.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Bookmark size={40} />
          </div>
          <p>Your list is empty. Add videos to watch later.</p>
        </div>
      ) : (
        <div className="mylist-grid">
          {myList.map((video) => (
            <div key={video.id} className="mylist-card">
              <div className="mylist-thumb" onClick={() => onPlay(video)}>
                <img src={video.thumbnail} alt={video.title} />
                <div className="video-overlay">
                  <Play className="play-icon" size={40} />
                </div>
              </div>

              <div className="mylist-info">
                <div className="mylist-title-row">
                  <h3 className="video-title">{video.title}</h3>
                  <button className="icon-btn" onClick={() => onRemove(video.id)} aria-label="Remove from list">
                    <Trash2 size={18} />
                  </button>
                </div>
                <p className="video-description">{video.description}</p>
                <div className="video-meta">
                  <span className="category">{video.category}</span>
                  <span className="duration">⏱️ {video.duration}</span>
                  <span className="rating">⭐ {video.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default MyListSection
