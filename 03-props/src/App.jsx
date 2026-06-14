import React from 'react';
import Card from './components/Card'
const App = () => {
  return (
    <div className="parent">
     <Card user='Aarez' age={22} img='https://media.istockphoto.com/id/2204704413/photo/holographic-background-diamond-on-shiny-background-rainbow-effect.webp?a=1&b=1&s=612x612&w=0&k=20&c=v0xrlp7LY9pmfsA_e7ngWfn8slhiCMEH1UiHFIVDecI=' />
     <Card user='Ali Ahmed' age={42} img='https://images.unsplash.com/photo-1749953919783-100fbc23e39f?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
     <Card user='Ammad ud din Muhammad' age={19} img='https://images.unsplash.com/photo-1749953919783-100fbc23e39f?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  )
}

export default App;
