import Cookies from "js-cookie";
import axios from "axios";

const SESSION_TOKEN = "SessionToken";
const USER_DATA = "UserData";
const COOKIE_EXPIRY = 1;
var token;
class SessionManager {
  static shared = new SessionManager();

  async getData() {
    try {
      token = await this.getSessionToken();
      // console.log("token2", token);
      const response = await axios.get(`http://localhost:5000/api/verifyUser`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // console.log("res====>", response);
      if (response.status === 200) {
        this.storeUserData(response.data.user);
        return response.data.user;
      }
    } catch (error) {
      console.error("Verification failed:", error?.response || error);
      return null;
    }
  }
 

  setSessionToken(token) {
    console.log("token set");
    Cookies.set(SESSION_TOKEN, token, { expires: COOKIE_EXPIRY });
  }

  getSessionToken() {
    return Cookies.get(SESSION_TOKEN);
  }

  storeUserData(user) {
    Cookies.set(USER_DATA, JSON.stringify(user), { expires: COOKIE_EXPIRY });
  }

  retrieveUserData() {
    const userData = Cookies.get(USER_DATA);
    return userData ? JSON.parse(userData) : null;
  }

  clearSession() {
    Cookies.remove(SESSION_TOKEN);
    Cookies.remove(USER_DATA);
  }
}

export default SessionManager;


