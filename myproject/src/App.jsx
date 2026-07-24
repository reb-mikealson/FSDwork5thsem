import React from 'react'
import Student from './Components/Student'

const App = () => {
  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      <Student />
      <Student />
      <Student />
    </div>
  )
}

export default App