// Write your code here
import {Component} from 'react'

import './index.css'

class RandomNumberGenerator extends Component {

  state = {count: 0}

  generateNum = () => {
    const randomNum = Math.floor(Math.random() * 100)
    this.setState({count: randomNum})
  }
  render() {
    const {count} = this.state
    return (
      <div className="bg-container">
        <div className="random-num-container">
          <h1 className="num-heading">Random Number</h1>
          <p className="num-description">
            Generate a random number in the range of 0 to 100
          </p>
          <button type="button" className="btn" onClick={this.generateNum}>
            Generate
          </button>
          <p className="count">{count}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
