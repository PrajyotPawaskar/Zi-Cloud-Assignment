import './App.css'
import Navbar from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import Form from './components/Form.jsx'
import Chat from './components/Chat.jsx'
function App() {
  return (
    <>
    <div className="App h-screen w-full box-border p-4 flex flex-row gap-4 ">
      <Navbar />
      <div className='flex flex-col h-full w-full box-border p-2'>
          <Header />
          <div className='flex h-full w-full box-border rounded-lg justify-center items-center'>
          <Chat />
          <Form />
          </div>
      </div>
    </div>
    </>
  )
}

export default App
