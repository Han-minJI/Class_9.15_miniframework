import { Component } from "../common/Component.js";

export class About extends Component {
  render() {
    const section = document.createElement("section");
    section.id = "about";
    section.classList.add("about-section");
    section.innerHTML = `
      <h2>About ${this.props.firstname} ${this.props.lastname}</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat, commodi! Impedit similique aperiam accusamus obcaecati dignissimos. Commodi fugit laborum voluptas nihil corrupti nemo distinctio saepe!</p>
    `;

    return section;
  }
}
