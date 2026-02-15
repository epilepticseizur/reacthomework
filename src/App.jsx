import { useState, useMemo, useRef, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Counter(){
  const [count, setCount] = useState(0)
  const x = useMemo(() => {
    console.log("x10")
    return count * 10
  }, [count])

  return(
    <div>
      <h2>count {count}</h2>
      <h2>count x10 {x}</h2>
      <button onClick={() => setCount(count+1)}>+</button>
      <button onClick={() => setCount(count-1)}>-</button>
      <button onClick={() => setCount(0)}>res</button>
    </div>
  )
}
function City(){
  const [search, setSearch] = useState("")
  const inputRef = useRef(null)
  const cities =[ "kyiv", "kharkiv", "dnipro", "odesa", "lviv", "ivf"]
  const filteredCities = cities.filter(city =>city.includes(search))
  const focusInput = () => {inputRef.current.focus()}

  return(
    <>
    <button onClick={focusInput}>focus</button>

    <input type="text" ref={inputRef} value={search} onChange={(e) => setSearch(e.target.value)} />

    <ul>{filteredCities}</ul>
    </>
  )

}


function Timer(){
  const [time, setTime] = useState(0)
  const intervalRef = useRef(null)

  const start = () => {

    intervalRef.current = setInterval(() => {setTime(prev => prev + 1);},1000)
    
  }
  const stop = () => {clearInterval(intervalRef.current)
    intervalRef.current = null}
  
  return(
    <div>
      <h2>time {time}</h2>
      <button onClick={start}>start</button>
      <button onClick={stop}>stop</button>
    </div>
  )

}


function PrevValue(){
  const [value, setValue] = useState(0)
  const prevValue = useRef(null)

  useEffect(() => {prevValue.current = value},[value])

  return (
    <div>
      <h2>Current: {value}</h2>
      <h3>Previous: {prevValue.current}</h3>

      <button onClick={() => setValue(value + 1)}>+</button>
    </div>
  )
}
function App(){
  return(
    <>
    <Counter/>
    <City/>
    <Timer/>
    <PrevValue/>
    </> 
  )
}
export default App
