const State = {
  user:null,
  users:demoUsers,
  projects:[],
  tasks:[]
};

function saveState(){
  localStorage.setItem("devpro",JSON.stringify(State));
}

(function(){
  const s=localStorage.getItem("devpro");
  if(s) Object.assign(State,JSON.parse(s));
})();

let editingProjectId = null;
let editingTaskId = null;
let editingUserId = null;