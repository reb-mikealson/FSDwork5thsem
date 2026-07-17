import React from 'react'

const Card = () => {
  return (
    <div>
        <center>
            <div style={{
            border: '2px solid black',
            width: '300px',
            height: '355px',
            backgroundColor: 'lightgray',
            padding: '20px',
            margin: '20px',
        }}>
            <center>
            <h2 style={{ color: 'purple' }}>ABES STUDENT CARD</h2>
            <img src="https://img.magnific.com/free-vector/urban-boy-character_1308-28395.jpg?semt=ais_hybrid&w=740&q=80" alt="Student" style={{ width: '100px', height: '100px' }} />
            <h3 style={{ color: 'blue' }}>B.Tech: CSE-DS</h3>
            <h3 style={{ color: 'blue' }}>Name: Pratha</h3>
            <h3 style={{ color: 'blue' }}>Roll No: 137</h3>
            <h3 style={{ color: 'blue' }}>Year: 3</h3>
            </center>
        </div>
        </center>
    </div>
  )
}

export default Card