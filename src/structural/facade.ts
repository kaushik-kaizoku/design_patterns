class AuthService {
  getNewToken() {
    console.log("Generated new token");    
  }
}

class DataService {
  getMyToken() {
    console.log("Got the token from backend");
  }
}

class ThirdPartyAPIFacade {
  private authService = new AuthService();
  private dataService = new DataService();

  implementAuth() {
    this.authService.getNewToken();
    this.dataService.getMyToken();
  }
}

export { ThirdPartyAPIFacade }