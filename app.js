// Simple localStorage-based login system

const USERS_KEY = "demo_users";
const SESSION_KEY = "demo_session";

function readUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; }
}
function writeUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function setSession(phone) { localStorage.setItem(SESSION_KEY, phone); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }
function currentUser() {
  const phone = localStorage.getItem(SESSION_KEY);
  if (!phone) return null;
  return readUsers().find(u => u.phone === phone) || null;
}
function hash(s) {
  let h=0; for (let i=0;i<s.length;i++){ h=(h<<5)-h+s.charCodeAt(i); h|=0; }
  return String(h);
}
function ensureSeedUser() {
  const users = readUsers();
  if (users.length === 0) {
    users.push({ phone:"12345", password:hash("test"), name:"Demo User", balance:1000 });
    writeUsers(users);
  }
}
function register(phone, pass, name) {
  const users = readUsers();
  if (users.find(u => u.phone===phone)) { alert("Already registered."); return false; }
  users.push({ phone, password: hash(pass), name, balance: 1000 });
  writeUsers(users);
  return true;
}
function login(phone, pass) {
  const users = readUsers();
  const u = users.find(u => u.phone===phone && u.password===hash(pass));
  if (u) { setSession(u.phone); return true; }
  return false;
}
function logout() { clearSession(); window.location.href="index.html"; }
