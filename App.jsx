import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  // 🔹 API Call
  const getData = async () => {
    setLoading(true)
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=12`
    )

    setUserData(prev => [...prev, ...response.data])
    setLoading(false)
  }

  // 🔹 Page change par data load
  useEffect(() => {
    getData()
  }, [page])

  // 🔹 Infinite Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 1 >=
        document.documentElement.scrollHeight
      ) {
        setPage(prev => prev + 1)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-black min-h-screen p-5 text-white">

      <h1 className="text-center text-2xl mb-6 ll">
        ALL IMPRESSIVE IMAGES
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {userData.map((elem, idx) => (
          <div key={idx} className="w-24">
            <a href={elem.url} target="_blank" rel="noreferrer">
              <div className="overflow-hidden rounded">
                <img
                  src={elem.download_url}
                  alt=""
                  className="h-25 w-35 flex-wrap object-cover hover:scale-110 transition"
                />
              </div>
              <h3  id='hh' className="text-center  text-sm">
                {elem.author}
              </h3>
            </a>
          </div>
        ))}
      </div>

      {loading && (
        <h3 className="text-center mt-6 text-gray-400">
          Loading more images...
        </h3>
      )}

    </div>
  )
}

export default App
