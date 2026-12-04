import '@/styles/global.css'
import Register from '@/pages/Register.jsx'
import Login from '@/pages/Login.jsx'

function App() {
  return (
    <>
      <div class='hero '>
        <h1>PROGRAMMATE</h1>
        <h2 class='subtitle'>BUILD, OPTIMISE, EXECUTE.</h2>
      </div>

      <Register />
      <hr />
      <Login />
      
    </>
  )
}

export default App