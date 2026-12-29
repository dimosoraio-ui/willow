//willow widget 1
const fm=FileManager.local(),dir=fm.documentsDirectory(),P=n=>fm.joinPath(dir,"willow-"+n),fam=config.widgetFamily||"large",acc=fam.startsWith("accessory")
const J=async()=>{try{const q=new Request(B+"/r/"+R+"?t="+Date.now());q.timeoutInterval=8;const t=await q.loadString(),d=JSON.parse(t);if(d.error=="none")return{off:1};if(!d.v)throw 0;fm.writeString(P("d.json"),t);return d}catch(e){try{return JSON.parse(fm.readString(P("d.json")))}catch(x){return null}}}
const I=async k=>{try{const q=new Request(B+"/r/"+R+"/"+k+"?t="+Date.now());q.timeoutInterval=10;const i=await q.loadImage();fm.writeImage(P(k+".jpg"),i);return i}catch(e){return fm.fileExists(P(k+".jpg"))?fm.readImage(P(k+".jpg")):null}}
const d=await J(),w=new ListWidget(),now=Date.now(),C=(a,o=1)=>new Color(a,o)
const days=x=>{const[y,m,q]=x.split("-").map(Number),t=new Date();return Math.round((new Date(y,m-1,q)-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)}
const inD=n=>n==0?"today":n==1?"tomorrow":"in "+n+" days",sh=(s,n)=>s.length>n?s.slice(0,n-1).trim()+"…":s
const sha=(x,c)=>{if(c&&c.lit){x.shadowColor=C("#0a1230",.55);x.shadowRadius=2.5}}
const T=(o,t,s,b,c,l=1)=>{const x=o.addText(t);x.font=b?Font.boldRoundedSystemFont(s):Font.mediumSystemFont(s);if(c)x.textColor=c;x.lineLimit=l;x.minimumScaleFactor=.6;sha(x,c);return x}
if(!d||d.off){T(w,"Willow",16,1);T(w,d?"The widget is turned off in Willow.":"No internet yet.",13,0,null,3);w.refreshAfterDate=new Date(now+9e5)}
else{const run=d.st=="run"&&(!d.end||d.end>now),done=d.st=="run"&&d.end&&d.end<=now,pause=d.st=="pause",ex=d.ex&&days(d.ex[1])>=0?d.ex[0]+" "+inD(days(d.ex[1])):"",str=d.streak>0?d.streak+" day streak":"",note=d.note&&now-d.note.at<2592e5?d.note.t:"",mm=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0")
const clock=(o,s,c)=>{if(d.end){const x=o.addDate(new Date(d.end));x.applyTimerStyle();x.font=Font.boldRoundedSystemFont(s);if(c)x.textColor=c;x.lineLimit=1;x.minimumScaleFactor=.5;sha(x,c);return x}return T(o,"Studying",s*.6,1,c)}
w.refreshAfterDate=new Date(run&&d.end?Math.min(d.end+2e3,now+12e5):now+6e5)
if(acc){if(fam=="accessoryInline")T(w,run?d.n+(d.end?" until "+new Date(d.end).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):""):ex||str||"Willow",13)
else if(fam=="accessoryCircular"){w.addAccessoryWidgetBackground=true;const c=(t,s)=>{const x=T(w,t,s,1);x.centerAlignText();return x};if(run&&d.end){const x=clock(w,15);x.centerAlignText()}else{c(String(d.streak||0),24);c("days",10)}}
else if(run){T(w,sh(d.n,18),14,1);clock(w,28)}
else if(done){T(w,"Time's up!",18,1);T(w,sh(d.n,20)+" is done",13)}
else if(pause){T(w,sh(d.n,18)+" is paused",14,1);if(d.left)T(w,mm(d.left)+" left",20,1)}
else if(note){T(w,note,14,1,null,3)}
else{T(w,str||"Willow",16,1);if(ex)T(w,ex,13,0,null,2)}}
else{const k=fam=="small"?"s":fam=="medium"?"m":"l",im=await I(k);if(im)w.backgroundImage=im;else w.backgroundColor=C(d.dark?"#0f1c48":"#8cd0ee")
const ink=d.dark?C("#ffffff"):C("#12302a");if(d.dark)ink.lit=1;const big=run?null:done?"Time's up!":pause?(d.left?mm(d.left):"Paused"):str||"Willow",sub=run?d.n:done?d.n+" is done":pause?d.n+" is paused":ex||(d.today?d.today+" min today":"")
if(k=="s"){w.setPadding(13,14,12,12);if(run){T(w,sh(d.n,16),13,1,ink);clock(w,30,ink)}else{T(w,big,19,1,ink);if(sub)T(w,sub,12,0,ink,2)}w.addSpacer()}
else if(k=="m"){w.setPadding(16,18,14,18);const h=w.addStack();h.layoutVertically();h.size=new Size(170,0);if(run){T(h,sh(d.n,20),16,1,ink);clock(h,46,ink)}else{T(h,big,27,1,ink);if(sub)T(h,sub,14,0,ink,2)}w.addSpacer();if(note){const b=w.addStack();b.backgroundColor=C("#fffdf2",.94);b.cornerRadius=13;b.setPadding(8,11,8,11);b.size=new Size(178,0);T(b,note,13,1,C("#15332a"),2)}}
else{w.setPadding(10,10,10,10);w.addSpacer();const b=w.addStack();b.centerAlignContent();b.size=new Size(0,56);b.backgroundColor=C("#fffdf2",.96);b.cornerRadius=18;b.setPadding(4,16,4,16);const dk=C("#15332a"),dm=C("#4c6659"),a=b.addStack();a.layoutVertically();if(run){T(a,sh(d.n,note?16:26),13,1,dm);clock(a,26,dk)}else{T(a,big,21,1,dk);if(sub)T(a,sub,13,0,dm)}b.addSpacer();if(note){const n=b.addStack();n.size=new Size(140,0);T(n,note,13,1,C("#1c6b4d"),3)}}}}
Script.setWidget(w)
if(!config.runsInWidget)await w.presentLarge()
