import { Component } from "../common/Component.js";
import { Header } from "./Header.js";
import { Footer } from "./Footer.js";
import { About } from "./About.js";
import { Projects } from "./Projects.js";
import { Contanct } from "./Contanct.js";

export class App extends Component {
  render() {
    const appContainer = document.createElement("div");
    appContainer.innerHTML = `
    <div class="header"></div>
      <main>
        <h1 class='display-5">Welcome to my app!</h1>
      </main>
    <div class="footer1"></div>
    `;

    // Append components into app cnotainer
    const header = new Header({
      title: "My simple Framework",
    }).render();
    appContainer.querySelector(".header").appendChild(header);

    const about = new About({
      firstname: "John",
      lastname: "Smith",
    }).render();
    appContainer.querySelector("main").appendChild(about);

    const projects = new Projects().render();
    appContainer.querySelector("main").appendChild(projects);

    const contact = new Contanct().render();
    appContainer.querySelector("main").appendChild(contact);

    const footer = new Footer({
      year: new Date().getFullYear(),
    }).render();
    appContainer.querySelector(".footer1").appendChild(footer);

    return appContainer;
  }
}
