interface Button {
  paint() : void;
}

interface Checkbox {
  paint() : void;
}

class LightButton implements Button {
  paint() {
    console.log("Rendering a light-themed button 🩶");
  }
}

class DarkButton implements Button {
  paint(): void {
    console.log("Rendering a dark-themed button ⚫");
  }
}

class LightCheckbox implements Checkbox {
  paint(): void {
    console.log("Rendering a light-themed checkbox 🩶");
  }
}

class DarkCheckbox implements Checkbox {
  paint(): void {
    console.log("Rendering a dark-themed checkbox ⚫");
  }
}

interface GUIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

class LightThemeFactory implements GUIFactory {
  createButton(): Button {
    return new LightButton();
  }

  createCheckbox(): Checkbox {
    return new LightCheckbox();
  }
}

class DarkThemeFactory implements GUIFactory {
  createButton(): Button {
    return new DarkButton();
  }

  createCheckbox(): Checkbox {
    return new DarkCheckbox();
  }
}
function renderUI(factory: GUIFactory) {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();

  button.paint();
  checkbox.paint();
}

export {
  renderUI,
  LightThemeFactory,
  DarkThemeFactory,
}
