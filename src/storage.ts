import type {Note,Progress} from './types';
export const defaultProgress:Progress={name:'',team:'',xp:0,completed:[],activities:{},lastModule:1,theme:'dark',reducedMotion:false};
export function loadProgress():Progress{try{return {...defaultProgress,...JSON.parse(localStorage.getItem('vex-progress-v1')||'{}')}}catch{return defaultProgress}}
export function saveProgress(p:Progress){localStorage.setItem('vex-progress-v1',JSON.stringify(p))}
export function loadNotes():Note[]{try{return JSON.parse(localStorage.getItem('vex-notes-v1')||'[]')}catch{return[]}}
export function saveNotes(n:Note[]){localStorage.setItem('vex-notes-v1',JSON.stringify(n))}
export function downloadJson(data:unknown,name:string){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
