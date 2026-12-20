function remove(s,id){
 const at=s.rows.findIndex(r=>r.id===id);
 if(at<0)throw Error('Entry no longer available.');
 return 'Removed '+s.rows.splice(at,1)[0].name;
}
export const initial=()=>({next:1,rows:[],active:null,served:0,total:0});
const ticket=n=>'A'+String(n).padStart(3,'0');
const elapsed=ms=>Math.max(0,Math.floor(ms/1000))+'s';
export function change(s,a,d,id,now){
 if(a==='issue'){const name=ticket(s.next++);s.rows.push({id:s.next,name,start:now});return 'Issued '+name}
 if(a==='Cancel')return remove(s,id);
 if(a==='call'){
 if(s.active)throw Error('Finish or return the current ticket first.');
 if(!s.rows.length)throw Error('Nobody is waiting.');
 s.active=s.rows.shift();s.active.called=now;return 'Serving '+s.active.name}
 if(!s.active)throw Error('Call a ticket first.');
 const x=s.active;s.active=null;
 if(a==='skip'){s.rows.push({...x,start:now});return 'Returned '+x.name}
 s.served++;s.total+=Math.max(0,now-x.called);return 'Finished '+x.name;
}
export function view(s,d,now){
 return {metrics:[['Now serving',s.active?.name??'Available'],['Waiting',s.rows.length],['Completed',s.served]],rows:s.rows.map((x,i)=>[x.name,'Waiting '+elapsed(now-x.start),i?'#'+(i+1):'Next','Cancel',x.id]),help:'Current service '+(s.active?elapsed(now-s.active.called):'—')+' · Average completed service '+(s.served?elapsed(s.total/s.served):'—')}
}
