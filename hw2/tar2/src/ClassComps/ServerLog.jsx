import React, { Component } from 'react';

export default class ServerLog extends Component {
  constructor(props) {
    super(props);

    this.state = {
      logs: []
    };
  }

  componentDidMount() {
    if (this.props.isActive) {
      this.startInterval();
    }
  }

  componentDidUpdate(prevProps) {
    if (this.props.isActive && !prevProps.isActive) {
      this.startInterval();
      console.log("Timer started");
    } else if (!this.props.isActive && prevProps.isActive) {
      this.stopInterval();
      console.log("Timer stopped");
    }
  }

  componentWillUnmount() {
    this.stopInterval();
  }

  startInterval = () => {
    if (!this.intervalId) {
      this.intervalId = setInterval(() => {
        let log = {
          id: this.state.logs.length + 1,
          message: "Server Check Ok",
          timestamp: new Date().toLocaleTimeString()
        }
        this.setState(prevS => ({ logs: prevS.logs.concat(log)}));
        console.log("Log added:", this.state.logs.length + 1);
      }, 2000);
    }
  }

  stopInterval = () => {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  render() {
    let mappedLogs = this.state.logs.map((log, ind) =>
      <div key={ind}> {ind} Log: {log.message} at {log.timestamp}</div>
    );

    return (
        <div>
          {mappedLogs}
        </div>
    )
  }
}