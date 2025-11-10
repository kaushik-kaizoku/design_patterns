class Singleton {
  private static instance: Singleton;

  private constructor() {
    console.log("Singleton instance created!");
  }

  public static getInstance() {
    if(!Singleton.instance){
      this.instance = new Singleton();
    }
    return Singleton.instance
  }

  log(message: string) {
    console.log(`[LOG]: ${message}`);
  }
}

export { Singleton }