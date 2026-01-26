if(!State.user) location.href="login.html";

userInfo.textContent=`${State.user.name} (${State.user.role})`;

function logout(){
  localStorage.clear();
  location.href="login.html";
}

loadDashboard();
