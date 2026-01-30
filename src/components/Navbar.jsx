import { useEffect, useRef, useState } from 'react'
import { Search, Menu, X, Home, TrendingUp, Grid3x3, Bookmark, Phone } from './Icons'

const Navbar = ({ myListCount, searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuRef = useRef(null)

  const categories = ['all', 'action', 'comedy', 'drama', 'horror', 'sci-fi', 'documentary', 'adventure', 'thriller']

  const navItems = [
    { name: 'Home', icon: Home, href: '#home' },
    { name: 'Trending', icon: TrendingUp, href: '#trending' },
    { name: 'Categories', icon: Grid3x3, href: '#categories' },
    { name: 'My List', icon: Bookmark, href: '#mylist', count: myListCount },
    { name: 'Contact', icon: Phone, href: '#contact' }
  ]

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onDown = (e) => {
      if (!menuRef.current) return
      if (!menuRef.current.contains(e.target)) {
        setIsCategoryMenuOpen(false)
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`} ref={menuRef}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>StreamHub</h1>
        </div>

        <div className="navbar-search">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search videos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="navbar-menu">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="nav-item"
              onClick={(e) => {
                if (item.name === 'Categories') {
                  e.preventDefault()
                  setIsCategoryMenuOpen((v) => !v)
                  return
                }
                setIsCategoryMenuOpen(false)
              }}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
              {item.count > 0 && <span className="nav-count">{item.count}</span>}
            </a>
          ))}
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-search">
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="mobile-nav-item"
              onClick={(e) => {
                if (item.name === 'Categories') {
                  e.preventDefault()
                  setIsCategoryMenuOpen((v) => !v)
                  return
                }
                setIsCategoryMenuOpen(false)
                setIsMobileMenuOpen(false)
              }}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
              {item.count > 0 && <span className="nav-count">{item.count}</span>}
            </a>
          ))}
        </div>
      )}

      {isCategoryMenuOpen && (
        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => {
                setSelectedCategory(category)
                setIsCategoryMenuOpen(false)
                setIsMobileMenuOpen(false)
              }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
