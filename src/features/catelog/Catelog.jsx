import React, { Component } from "react";
import { BASE_PATH } from "../../app/constants";
// import Cart from "../cart";
import Category from "../category/Category";
import $ from "jquery";

class Catelog extends Component {
  render() {
    $("html, body").animate({ scrollTop: 0 }, 800);
    if (this.props.match.params.path.search("index.php") === 0) {
      window.location.href = BASE_PATH;
    } else if (this.props.match.params.path === "cad") {
      return <Category />;
    } else if (
      this.props.match.params.path !== "p" &&
      this.props.match.params.path !== "i" &&
      this.props.match.params.path !== "account"
    ) {
      return <Category match={this.props.match} />;
    } else {
      return false;
    }
  }
}

export default Catelog;
