
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoGallery from './components/VideoGallery'
import VideoModal from './components/VideoModal'
import MyListSection from './components/MyListSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [myList, setMyList] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    const savedList = localStorage.getItem('myList')
    if (savedList) {
      setMyList(JSON.parse(savedList))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('myList', JSON.stringify(myList))
  }, [myList])

  const addToMyList = (video) => {
    if (!myList.find(item => item.id === video.id)) {
      setMyList([...myList, video])
    }
  }

  const removeFromMyList = (videoId) => {
    setMyList(myList.filter(item => item.id !== videoId))
  }

  return (
    <div className="app">
      <Navbar 
        myListCount={myList.length}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <Hero onPlay={(video) => setSelectedVideo(video)} />
      <VideoGallery 
        setSelectedVideo={setSelectedVideo}
        myList={myList}
        addToMyList={addToMyList}
        removeFromMyList={removeFromMyList}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
      />

      <MyListSection
        myList={myList}
        onPlay={(video) => setSelectedVideo(video)}
        onRemove={(videoId) => removeFromMyList(videoId)}
      />
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App
