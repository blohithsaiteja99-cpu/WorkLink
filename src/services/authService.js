import { ROLES } from '../constants/roles.js';

const USERS_KEY = 'worklink_prototype_users';
const defaultUsers = [];
const getUsers=()=>{try{return JSON.parse(localStorage.getItem(USERS_KEY))||defaultUsers}catch{return defaultUsers}};
const saveUsers=u=>localStorage.setItem(USERS_KEY,JSON.stringify(u));
const safeUser=u=>{const {password:_,...rest}=u;return rest};

const authService={
 async login(email,password,details={}){
  await new Promise(r=>setTimeout(r,250));
  const users=getUsers(); let user=users.find(u=>u.email.toLowerCase()===email.toLowerCase());
  if(!user) throw new Error('No registered account found with this email. Please register first.');
  if(user.password!==password) throw new Error('Invalid email or password.');
  return {token:`prototype_session_${Date.now()}`,user:safeUser(user)};
 },
 async register({name,mobile,email,password,role,professions=[]}){
  await new Promise(r=>setTimeout(r,250)); const users=getUsers();
  if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())) throw new Error('An account with this email already exists. Please sign in.');
  const clean=professions.filter(Boolean); const user={id:Date.now(),name,mobile,email,password,role,avatar:name.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase(),professions:clean,profession:role===ROLES.WORKER?clean.join(', '):role===ROLES.MANAGER?'Manager':'Administrator'};
  users.push(user); saveUsers(users); return {token:`prototype_session_${Date.now()}`,user:safeUser(user)};
 },
 logout(){localStorage.removeItem('worklink_token');localStorage.removeItem('worklink_user')},
 getStoredUser(){try{const u=localStorage.getItem('worklink_user');return u?JSON.parse(u):null}catch{return null}},
 getStoredToken(){return localStorage.getItem('worklink_token')}
};
export default authService;
