const State = {
  user: null,
  users: demoUsers,
  projects: demoProjects || [],
  tasks: demoTasks || []
};

function saveState(){
  localStorage.setItem("devpro", JSON.stringify(State));
}

(function(){
  const s = localStorage.getItem("devpro");
  if (s) Object.assign(State, JSON.parse(s));
})();
