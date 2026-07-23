import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'

import {Ripple} from '@/components/canvasui/Ripple'
import {Asciify} from '@/components/canvasui/Asciify'
import {Glitch} from '@/components/canvasui/Glitch'

function App() {

  return (
    <Ripple trigger='click'>

    {/* // <Asciify>
    // <Glitch> */}



    <div style={{
      width: '100vw',
      height: '100vh',
      position: 'relative',
      zIndex: 1
    }}>
      <img src='./main.jpeg' style={{
        width: '100%',
        height: '100%'
      }}/>  
      <div style={{
        position: 'absolute',
        zIndex: 2,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        placeItems: 'center',
        justifyContent: 'center',
        top: 0,
        left: 0,
        color: '#f5f5f5',
        // fontFamily: 'system-ui',
        lineHeight: '1.2'
        
        // gap: '15px'
      }}>
        <p style={{
          fontSize: '70px',
          margin: 0
        }}>Inventory Planning</p>
        <p style={{
          fontSize: '70px',
          margin: 0
        }}>That Actually Works</p>

        <p style={{
          color: 'white',
          fontSize: '20px',
          // marginTop: '10px'
        }}>Predict demand, automate replenishment, and optimize inventory</p>

        <p style={{
          color: 'white',
          fontSize: '20px',
          marginTop: '5px'
        }}>across every sales channel with AI-powered forecasting.</p>

        <div style={{
          display: 'flex',
          gap: '20px',
        }}>



        <button style={{
          marginTop: '18px',
          color: 'black',
          backgroundColor: 'white',
          width: '150px',
          height: '40px',
          padding: '5px',
          borderRadius: '12px',
          border: 'none'
        }}>Book a Demo</button>

        <button style={{
          marginTop: '18px',
          color: 'black',
          backgroundColor: 'white',
          width: '150px',
          height: '40px',
          padding: '5px',
          borderRadius: '12px',
          border: 'none'
        }}>Talk to Founder</button>

        </div>
        </div> 
    </div>

        {/* </Asciify> */}
              {/* // </Glitch> */}


        </Ripple>
  )
}

export default App
