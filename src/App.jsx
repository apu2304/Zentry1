import './App.css'
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'
function App() {

  return (
    <>
     <Canvas>
      <color attach="background" args={['#241a1a']} />
      <Experience />
     </Canvas>
    </>
  )
}

export default App
