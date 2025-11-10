interface FileComponent {
  show(indent?: string): void;
}

class File implements FileComponent {
  constructor(private name: string) {};

  show(indent: string = "") {
    console.log(`${indent}📄 File: ${this.name}`); 
  }
} 

class Folder implements FileComponent {
  private children: FileComponent[] = [];

  constructor(private name: string) {};

  add(component: FileComponent) {
    this.children.push(component);
  }

  show(indent: string = "") {
    console.log(`${indent}📁 Folder: ${this.name}`);
    for(const child of this.children) {
      child.show(indent + "   ")
    }
  }
}

export { 
  File, 
  Folder,
}