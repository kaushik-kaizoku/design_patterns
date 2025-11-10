interface Notification {
  send(message: string): void;
}

class EmailNotification implements Notification {
  send(message: string) {
    console.log(`This is an Email notification: ${message}`)
  }
}

class SMSNotification implements Notification {
  send(message: string) {
    console.log(`This is a SMS notification: ${message}`);    
  }
}

class PushNotification implements Notification {
  send(message: string) {
    console.log(`This is Push notification: ${message}`);
  }
}

abstract class NotificationFactory {
  abstract createNotification(): Notification;

  notifyUser(message: string): void {
    const notification = this.createNotification();
    notification.send(message);
  }
}

class EmailFactory extends NotificationFactory {
  createNotification(): Notification {
    return new EmailNotification();
  }
}

class SMSFactory extends NotificationFactory {
  createNotification(): Notification {
    return new SMSNotification();
  }
}

class PushFactory extends NotificationFactory {
  createNotification(): Notification {
    return new PushNotification();
  }
}

export { NotificationFactory, EmailFactory, SMSFactory, PushFactory }