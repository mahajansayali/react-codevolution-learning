import React, { Component } from "react";

class Welcome extends Component {


  render() {
    return (
      <h1>
        Welcone {this.props.name} a.k.a {this.props.education}
      </h1>
    );
  }
}


export default Welcome;
