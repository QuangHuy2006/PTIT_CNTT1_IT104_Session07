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
class adminAcc extends Account {
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string,
    status: boolean
  ) {
    super(id, userName, password, isLogin, role);
  }
  banUser(id: number) {
    allUser.forEach((user) => {
        if(user.id == id){
            user.status = false;
        }
    });
  }
}
const allUser: userAcc[] = [];
const user = new userAcc(0, "Nguyen Van A", "0123456789", false, "user", true);
allUser.push(user);
if (user.status == true) {
  user.login();
} else {
  console.log("tài khoản đã bị khóa");
}
const admin = new adminAcc(0, "admin", "admin123", true, "admin", true);
admin.banUser(0);
if (user.status == true) {
  user.login();
} else {
  console.log("tài khoản đã bị khóa");
}
