'use client'

import { useState } from 'react'
import Image from 'next/image'

type View = 'home' | 'day1' | 'day2'

const day1Events = [
  { name: 'Inauguration', time: '9:00 AM - 10:00 AM', coordinator: 'Dr. John Smith', contact: '+91 98765 43210' },
  { name: 'Tech Quiz', time: '10:30 AM - 12:00 PM', coordinator: 'Prof. Sarah Johnson', contact: '+91 98765 43211' },
  { name: 'Paper Presentation', time: '12:30 PM - 2:00 PM', coordinator: 'Dr. Michael Brown', contact: '+91 98765 43212' },
  { name: 'Coding Contest', time: '2:30 PM - 4:00 PM', coordinator: 'Prof. Emily Davis', contact: '+91 98765 43213' },
  { name: 'Debugging Challenge', time: '4:30 PM - 5:30 PM', coordinator: 'Dr. Robert Wilson', contact: '+91 98765 43214' },
  { name: 'Web Development', time: '6:00 PM - 7:30 PM', coordinator: 'Prof. Lisa Anderson', contact: '+91 98765 43215' },
  { name: 'UI/UX Design', time: '8:00 PM - 9:00 PM', coordinator: 'Dr. David Martinez', contact: '+91 98765 43216' },
  { name: 'App Development', time: '9:30 PM - 11:00 PM', coordinator: 'Prof. Jennifer Taylor', contact: '+91 98765 43217' },
  { name: 'Hackathon', time: '11:30 PM - 2:00 AM', coordinator: 'Dr. Christopher Lee', contact: '+91 98765 43218' },
  { name: 'Project Expo', time: '2:30 AM - 4:00 AM', coordinator: 'Prof. Amanda White', contact: '+91 98765 43219' }
]

const day2Events = [
  { name: 'Inauguration', time: '9:00 AM - 10:00 AM', coordinator: 'Dr. James Miller', contact: '+91 98765 43220' },
  { name: 'Treasure Hunt', time: '10:30 AM - 12:00 PM', coordinator: 'Prof. Maria Garcia', contact: '+91 98765 43221' },
  { name: 'Photography Contest', time: '12:30 PM - 2:00 PM', coordinator: 'Dr. Thomas Harris', contact: '+91 98765 43222' },
  { name: 'Short Film', time: '2:30 PM - 4:00 PM', coordinator: 'Prof. Patricia Clark', contact: '+91 98765 43223' },
  { name: 'Dance Battle', time: '4:30 PM - 6:00 PM', coordinator: 'Dr. Daniel Lewis', contact: '+91 98765 43224' },
  { name: 'Singing Competition', time: '6:30 PM - 8:00 PM', coordinator: 'Prof. Nancy Walker', contact: '+91 98765 43225' },
  { name: 'Debate', time: '8:30 PM - 10:00 PM', coordinator: 'Dr. Mark Hall', contact: '+91 98765 43226' },
  { name: 'Drama', time: '10:30 PM - 12:00 AM', coordinator: 'Prof. Susan Allen', contact: '+91 98765 43227' },
  { name: 'Fashion Show', time: '12:30 AM - 2:00 AM', coordinator: 'Dr. Kevin Young', contact: '+91 98765 43228' },
  { name: 'DJ Night / Cultural Night', time: '2:30 AM - 4:00 AM', coordinator: 'Prof. Michelle King', contact: '+91 98765 43229' }
]

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('home')
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedDay, setSelectedDay] = useState<'day1' | 'day2' | null>(null)

  const handleSelectDay = (day: 'day1' | 'day2') => {
    setSelectedDay(day)
    setIsAnimating(true)
    
    // After animation completes, navigate to the route
    setTimeout(() => {
      setCurrentView(day)
      setIsAnimating(false)
      setSelectedDay(null)
    }, 3500) // Match animation duration
  }

  return (
    <main className="parchment-map">
      {/* Parchment background with burnt edges */}
      <div className="parchment-bg"></div>
      
      {currentView === 'home' && (
        <HomeMap 
          onSelectDay={handleSelectDay}
          isAnimating={isAnimating}
          selectedDay={selectedDay}
        />
      )}
      
      {currentView === 'day1' && (
        <Day1Route onBack={() => setCurrentView('home')} />
      )}
      
      {currentView === 'day2' && (
        <Day2Route onBack={() => setCurrentView('home')} />
      )}
    </main>
  )
}

function HomeMap({ 
  onSelectDay, 
  isAnimating, 
  selectedDay 
}: { 
  onSelectDay: (day: 'day1' | 'day2') => void
  isAnimating: boolean
  selectedDay: 'day1' | 'day2' | null
}) {
  return (
    <div className={`home-map ${isAnimating ? 'animating' : ''}`}>
      <div className={`home-map-image-container ${isAnimating ? `split-${selectedDay}` : ''}`}>
        <div className="map-image-wrapper">
          <Image
            src="/Gemini_Generated_Image_9v6y959v6y959v6y.png"
            alt="Events Days Map - DAY 1 Technical Events and DAY 2 Non-Technical Events"
            fill
            className="home-map-image"
            priority
            unoptimized
          />
        </div>
        
        <div className={`map-split-left ${isAnimating ? 'split-open' : ''}`}></div>
        <div className={`map-split-right ${isAnimating ? 'split-open' : ''}`}></div>
        
        {/* Clickable overlay for DAY 1 - Left Side */}
        <div 
          className="clickable-area clickable-day1"
          onClick={() => onSelectDay('day1')}
          title="Click to view DAY 1 - Technical Events"
        >
        </div>

        {/* Clickable overlay for DAY 2 - Right Side */}
        <div 
          className="clickable-area clickable-day2"
          onClick={() => onSelectDay('day2')}
          title="Click to view DAY 2 - Non-Technical Events"
        >
        </div>
      </div>
    </div>
  )
}

function Day1Route({ onBack }: { onBack: () => void }) {
  const [selectedEvent, setSelectedEvent] = useState<typeof day1Events[0] | null>(null)

  return (
    <div className="detailed-route route-day1-detailed">
      <div className="route-back" onClick={onBack}>←</div>
      <div className="route-header">
        <h1 className="route-title-large">DAY 1</h1>
      </div>
      
      <div className="checkpoints-container">
        {day1Events.map((event, index) => (
          <Checkpoint
            key={index}
            name={event.name}
            time={event.time}
            coordinator={event.coordinator}
            contact={event.contact}
            position={index}
            total={day1Events.length}
            type="technical"
            onClick={() => setSelectedEvent(event)}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="map-decorations">
      </div>

      {selectedEvent && (
        <EventPopup
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  )
}

function Day2Route({ onBack }: { onBack: () => void }) {
  const [selectedEvent, setSelectedEvent] = useState<typeof day2Events[0] | null>(null)

  return (
    <div className="detailed-route route-day2-detailed">
      <div className="route-back" onClick={onBack}>←</div>
      <div className="route-header">
        <h1 className="route-title-large">DAY 2</h1>
      </div>
      
      <div className="checkpoints-container">
        {day2Events.map((event, index) => (
          <Checkpoint
            key={index}
            name={event.name}
            time={event.time}
            coordinator={event.coordinator}
            contact={event.contact}
            position={index}
            total={day2Events.length}
            type="cultural"
            onClick={() => setSelectedEvent(event)}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="map-decorations">
      </div>

      {selectedEvent && (
        <EventPopup
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  )
}

function Checkpoint({ 
  name, 
  time,
  coordinator,
  contact,
  position, 
  total, 
  type,
  onClick
}: { 
  name: string
  time?: string
  coordinator?: string
  contact?: string
  position: number
  total: number
  type: 'technical' | 'cultural'
  onClick?: () => void
}) {
  const left = `${10 + (position / (total - 1)) * 80}%`
  const top = `${15 + (position / (total - 1)) * 70}%`
  
  const icons = type === 'technical' 
    ? ['💻', '⚙️', '🔧', '🌐', '🤖', '📊', '💡', '🔌', '⚡', '🎯']
    : ['📷', '🎤', '🎭', '🎵', '🎨', '🎪', '🎬', '🎪', '👗', '🎉']
  
  return (
    <div 
      className={`checkpoint checkpoint-${type}`}
      style={{ 
        left, 
        top,
        animationDelay: `${position * 0.1}s`
      }}
      onClick={onClick}
    >
      <div className="checkpoint-marker">
        <div className="checkpoint-icon">{icons[position] || '📍'}</div>
        <div className="checkpoint-pulse"></div>
      </div>
      <div className="checkpoint-label">
        <div className="checkpoint-name">{name}</div>
        {time && <div className="checkpoint-time">{time}</div>}
      </div>
    </div>
  )
}

function EventPopup({ 
  event, 
  onClose 
}: { 
  event: { name: string; time: string; coordinator: string; contact: string }
  onClose: () => void 
}) {
  return (
    <div className="event-popup-overlay" onClick={onClose}>
      <div className="event-popup" onClick={(e) => e.stopPropagation()}>
        <button className="event-popup-close" onClick={onClose}>×</button>
        <h2 className="event-popup-title">{event.name}</h2>
        <div className="event-popup-content">
          <div className="event-popup-item">
            <span className="event-popup-label">⏰ Timing:</span>
            <span className="event-popup-value">{event.time}</span>
          </div>
          <div className="event-popup-item">
            <span className="event-popup-label">👤 Coordinator:</span>
            <span className="event-popup-value">{event.coordinator}</span>
          </div>
          <div className="event-popup-item">
            <span className="event-popup-label">📞 Contact:</span>
            <span className="event-popup-value">{event.contact}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
