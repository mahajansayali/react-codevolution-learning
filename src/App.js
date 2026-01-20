import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';
import  Greet from './components/Greet';
import Welcome from './components/Welcome';
import Hello from './components/Hello';
import Message from './components/Message';
import Counter from './components/Counter';

class App extends Component {
  render() {
    return (
    <div className="App">
      <Counter />
      {/* <Message /> */}
      {/* <Greet name= "Rutuja" education="BCA" >
        <p>This is children props</p>
      </Greet>
      <Greet name ="Aditi" education="MCA">
        <button>Action</button>
      </Greet>
      <Greet name = "Tanaya" education= "MBA"/>

      <Welcome name= "Rutuja" education="BCA"/>
      <Welcome name ="Aditi" education="MCA"/>
      <Welcome name = "Tanaya" education= "MBA"/> */}

      {/* <Hello /> */}
    </div>
  );
}
}
export default App;
