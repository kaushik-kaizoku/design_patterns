interface Device {
  isEnabled(): boolean;
  enable(): void;
  disable(): void;
  setVolume(percent: number): void;
  getVolume(): number;
}

class TV implements Device {
  private on = false;
  private volume = 30;

  isEnabled(): boolean {
    return this.on;
  }

  enable(): void {
    this.on = true;
    console.log("TV is now on!");    
  }
  
  disable(): void {
    this.on = false;
    console.log("TV is now off!");    
  }
  
  setVolume(percent: number): void {
    this.volume = percent;
    console.log(`TV volume set to ${this.volume}% !`);    
  }

  getVolume(): number {
    return this.volume;
  }
}

class Radio implements Device {
  private on = false;
  private volume = 40;

  isEnabled(): boolean {
    return this.on;
  }

  enable(): void {
    this.on = true;
    console.log("Radio is now on!");    
  }
  
  disable(): void {
    this.on = false;
    console.log("Radio is now off!");    
  }
  
  setVolume(percent: number): void {
    this.volume = percent;
    console.log(`Radio volume set to ${this.volume}% !`);    
  }

  getVolume(): number {
    return this.volume;
  }
}

class RemoteControl {
  protected device: Device;

  constructor(device: Device) {
    this.device = device;
  }

  togglePower() {
    if (this.device.isEnabled()) {
      this.device.disable();
    } else {
      this.device.enable();
    }
  }

  volumeUp() {
    const volume = this.device.getVolume();
    this.device.setVolume(volume + 5);
  }

  volumeDown() {
    const volume = this.device.getVolume();
    this.device.setVolume(volume - 5);
  }
}

class AdvancedRemote extends RemoteControl {
  mute() {
    this.device.setVolume(0);
    console.log("Device muted!!");    
  }
}

export { TV, Radio, RemoteControl, AdvancedRemote }