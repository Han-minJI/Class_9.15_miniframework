// Class Component
export class Component {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
  }

  // Fallback/Placeholder method for component to overwrite
  // All child classes need to overwrite this function
  render() {
    throw new Error("Component must have a render method!");
  }

  mount(container) {
    this.element = this.render();
    container.appendChild(this.element);
  }
}
