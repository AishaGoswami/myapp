import React from 'react'
import Test from './components/Test'
import Page from './components/Page'

const App = () => {
  let isLogin = true

  let styleofHeading = {
    color:"white",
    backgroundColor:"green",
    textAlign:"center"
  }
  return (
    <>
    <Test/>
    <Page/>
  <h1 style={{color:"red"}}>
    Hello react class
  </h1>


  <h2 style={{color:isLogin?"green":"red"}}>
    Status</h2>

    <h3 style={styleofHeading}>hello Guys...!</h3>
    </>
  )
}

export default App;