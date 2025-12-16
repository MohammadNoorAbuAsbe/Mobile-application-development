import React, { Component } from "react";
import LikeDisplay from "../FuncComps/LikeDisplay";

export default class Post extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isLiked: false,
      likeCount: 0
    };
  }

  toggleLike = () => {
    this.setState((prevState) => ({
      isLiked: !prevState.isLiked,
      likeCount: prevState.isLiked ? prevState.likeCount - 1 : prevState.likeCount + 1
    }));
  };

  render() {
    return (
      <div>
        <h3>פוסט לדוגמה</h3>

        <button onClick={this.toggleLike}>
          {this.state.isLiked ? "Unlike" : "Like"}
        </button>

        <LikeDisplay
          isLiked={this.state.isLiked}
          likeCount={this.state.likeCount}
        />
      </div>
    );
  }
}