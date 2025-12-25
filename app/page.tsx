'use client'

import { useState } from 'react'
import Image from 'next/image'

type View = 'home' | 'day1' | 'day2'

const day1Events = [
  { name: 'Inauguration', time: '9:00 AM - 10:00 AM' },
  { name: 'Tech Quiz', time: '10:30 AM - 12:00 PM' },
  { name: 'Paper Presentation', time: '12:30 PM - 2:00 PM' },
  { name: 'Coding Contest', time: '2:30 PM - 4:00 PM' },
  { name: 'Debugging Challenge', time: '4:30 PM - 5:30 PM' },
  { name: 'Web Development', time: '6:00 PM - 7:30 PM' },
  { name: 'UI/UX Design', time: '8:00 PM - 9:00 PM' },
  { name: 'App Development', time: '9:30 PM - 11:00 PM' },
  { name: 'Hackathon', time: '11:30 PM - 2:00 AM' },
  { name: 'Project Expo', time: '2:30 AM - 4:00 AM' }
]

const day2Events = [
  'Inauguration',
  'Treasure Hunt',
  'Photography Contest',
  'Short Film',
  'Dance Battle',
  'Singing Competition',
  'Debate',
  'Drama',
  'Fashion Show',
  'DJ Night / Cultural Night'
]

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('home')

  return (
    <main className="parchment-map">
      {/* Parchment background with burnt edges */}
      <div className="parchment-bg"></div>
      
      {currentView === 'home' && (
        <HomeMap onSelectDay={(day) => setCurrentView(day)} />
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

function HomeMap({ onSelectDay }: { onSelectDay: (day: 'day1' | 'day2') => void }) {
  return (
    <div className="home-map">
      <div className="home-map-image-container">
        <Image
          src="/Gemini_Generated_Image_9v6y959v6y959v6y.png"
          alt="Events Days Map - DAY 1 Technical Events and DAY 2 Non-Technical Events"
          fill
          className="home-map-image"
          priority
          unoptimized
        />
        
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
  return (
    <div className="detailed-route route-day1-detailed">
      <div className="route-back" onClick={onBack}>← Back to Map</div>
      <div className="route-header">
        <h1 className="route-title-large">DAY 1</h1>
      </div>
      
      <div className="checkpoints-container">
        <RoutePath total={day1Events.length} type="technical" />
        {day1Events.map((event, index) => (
          <Checkpoint
            key={index}
            name={event.name}
            time={event.time}
            position={index}
            total={day1Events.length}
            type="technical"
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="map-decorations">
      </div>
    </div>
  )
}

function Day2Route({ onBack }: { onBack: () => void }) {
  return (
    <div className="detailed-route route-day2-detailed">
      <div className="route-back" onClick={onBack}>← Back to Map</div>
      <div className="route-header">
        <h1 className="route-title-large">DAY 2</h1>
      </div>
      
      <div className="checkpoints-container">
        <RoutePath total={day2Events.length} type="cultural" />
        {day2Events.map((event, index) => (
          <Checkpoint
            key={index}
            name={event}
            position={index}
            total={day2Events.length}
            type="cultural"
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="map-decorations">
      </div>
    </div>
  )
}

function RoutePath({ total, type }: { total: number; type: 'technical' | 'cultural' }) {
  // Calculate path points as percentages
  const points = Array.from({ length: total }, (_, i) => {
    const x = 10 + (i / (total - 1)) * 80
    const y = 15 + (i / (total - 1)) * 70
    return { x, y }
  })

  // Create SVG path string
  const pathData = points
    .map((point, i) => `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ')

  return (
    <svg 
      className="route-path-svg" 
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1
      }}
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <path
        d={pathData}
        fill="none"
        stroke={type === 'technical' ? '#8B4513' : '#6B4423'}
        strokeWidth="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
        className="route-path-line"
      />
    </svg>
  )
}

function Checkpoint({ 
  name, 
  time,
  position, 
  total, 
  type 
}: { 
  name: string
  time?: string
  position: number
  total: number
  type: 'technical' | 'cultural'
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
