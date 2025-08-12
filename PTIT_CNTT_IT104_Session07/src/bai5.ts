class Account {
  id: number;
  userName: string;
  password: string;
  isLogin: boolean;
  role: string;
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string
  ) {
    this.id = id;
    this.userName = userName;
    this.password = password;
    this.isLogin = isLogin;
    this.role = role;
  }
  login(): void {
    this.isLogin = true;
  }
  logout(): void {
    if (this.isLogin == true) {
      this.isLogin = false;
    }
  }
}
class userAcc extends Account {
  status: boolean;
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string,
    status: boolean
  ) {
    super(id, userName, password, isLogin, role);
    this.status = status;
  }
}
const user = new userAcc(0, "Nguyen Van A", "0123456789", false, "user", true);
if (user.status == true) {
  user.login();
} else {
  console.log("tài khoản đã bị khóa");
}
