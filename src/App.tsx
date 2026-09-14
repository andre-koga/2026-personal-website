import { Overlay } from './components/Overlay'
import { Scene } from './components/Scene'
import { useMarbleMonth } from './hooks/useMarbleMonth'

export default function App() {
  const { count, droppingIndex, onDropComplete } = useMarbleMonth()

  return (
    <div className="page">
      <Overlay months={count} />
      <Scene
        count={count}
        droppingIndex={droppingIndex}
        onDropComplete={onDropComplete}
      />
    </div>
  )
}
