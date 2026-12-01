import {describe,expect,it,vi} from 'vitest';
import {defaultProgress,loadProgress,saveProgress} from './storage';

describe('progress storage',()=>{
  it('saves and loads progress',()=>{
    const data:Record<string,string>={};
    vi.stubGlobal('localStorage',{getItem:(k:string)=>data[k]??null,setItem:(k:string,v:string)=>{data[k]=v}});
    saveProgress({...defaultProgress,xp:125,completed:[1]});
    expect(loadProgress().xp).toBe(125);
    expect(loadProgress().completed).toEqual([1]);
  });
});
