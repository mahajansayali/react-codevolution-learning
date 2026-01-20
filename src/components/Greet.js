import React from 'react';

// function Greet(){
//     return <h1>Hello Sayali</h1>           // functional component syntax
// }

 const Greet = props => {
    console.log(props);
    return(
        <div>
   <h1>
     Hello {props.name} a.k.a {props.education}
   </h1>
   {props.children}
   </div>
    )
 }


export default Greet;

