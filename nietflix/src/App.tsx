// eslint-disable-next-line @typescript-eslint/no-unused-vars
import Login from './login.tsx'
//import './App.css'

function App() {

  const isLogedIn:boolean = false;
if (isLogedIn) {
    return (
    <>

    </>
  )
}
else{
return (  <>
<Login></Login>
  </>)
}


}

export default App
