import { Component } from "../common/Component.js";

export class Navigation extends Component {
  render() {
    const navigation = document.createElement("nav");
    navigation.innerHTML = `
    <menu>
      <li><a href="#">About Me</a></li>
      <li><a href="#">Projects</a></li>
      <li><a href="#">Contact Me</a></li>
    </menu>`;

    return navigation;
  }
}
