import urllib.request,urllib.error,json,base64,time
BASE='http://127.0.0.1:9015'
PROJECT='demo-cw-lease'
DAY=86400000
ms=int(time.time()*1000)
def enc(o):return base64.urlsafe_b64encode(json.dumps(o,separators=(',',':')).encode()).rstrip(b'=').decode()
def mock(uid):
 t=int(time.time())
 return enc({'alg':'none','typ':'JWT'})+'.'+enc({'iss':'https://securetoken.google.com/'+PROJECT,'aud':PROJECT,'iat':t,'exp':t+3600,'auth_time':t,'sub':uid,'user_id':uid,'firebase':{'sign_in_provider':'custom','identities':{}}})+'.'
def io(method,path,body=None,user='admin',expect=200):
 tok='owner' if user=='admin' else mock(user)
 req=urllib.request.Request(BASE+(path or '/')+'.json?ns='+PROJECT+'-default-rtdb'+('' if user=='admin' else '&auth='+tok),method=method,headers={'Content-Type':'application/json',**({'Authorization':'Bearer owner'} if user=='admin' else {})},data=None if body is None else json.dumps(body).encode())
 try:
  with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req,timeout=3) as r: code,data=r.status,json.load(r)
 except urllib.error.HTTPError as e:code,data=e.code,e.read().decode()
 if expect==403:assert code in (401,403),(method,path,user,code,data)
 else: assert code==expect,(method,path,user,code,data)
 return data
r='/residential/v1'
io('PUT','',{'residential':{'v1':{'leaseEnabled':True,'leaseEpoch':ms-90*DAY,'plots':{'2':{'owner':'alice','model':2,'name':'Luna'},'4':{'owner':'carol','model':3,'name':'Carol','lastActive':ms-3*DAY,'layoutKey':'lot4'}}}},'users':{'alice':{'homeLayout':{'lot2':{'chair':[0.42,0.5]}}}}})
stamp={'.sv':'timestamp'}
def claim(i,uid,model=2):return {'owner':uid,'model':model,'name':uid,'lastActive':stamp,'layoutKey':'lot'+str(i)}
# The owner can change only the model, with the same lease and layout pointer.
before=io('GET',r+'/plots/4',user='carol')
for model in range(10,20):
 io('PATCH',r+'/plots/4',{'model':model},'carol')
 assert io('GET',r+'/plots/4',user='carol')=={**before,'model':model}
for invalid_model in [20,19.1,-1,'19']:
 io('PATCH',r+'/plots/4',{'model':invalid_model},'carol',403)
io('PATCH',r+'/plots/4',{'model':5},'carol')
io('PUT',r+'/plots/6',claim(6,'new-owner',19),'new-owner')
assert io('GET',r+'/plots/6',user='new-owner')['model']==19
io('PATCH',r+'/plots/4',{'model':19},'bob',403)

io('PATCH',r+'/plots/4',{'model':6},'bob',403)
io('PATCH',r+'/plots/4',{'model':6,'layoutKey':'lot9'},'carol',403)
io('PATCH',r+'/plots/4',{'model':6,'name':'Alterado'},'carol',403)
io('PATCH',r+'/plots/4',{'model':6,'lastActive':{'.sv':'timestamp'}},'carol',403)
io('PATCH',r+'/plots/2',{'model':6},'alice',403)
io('PATCH',r,{'plots/4':claim(4,'bob'),'restores/carol':{'plot':'4','model':3,'layoutKey':'lot4'}},'bob',403)
io('PATCH',r,{'plots/2':claim(2,'bob')},'bob',403)
io('PATCH',r,{'plots/2':claim(2,'bob'),'restores/alice':{'plot':'2','model':9,'layoutKey':'lot2'}},'bob',403)
io('PATCH',r,{'plots/2':claim(2,'bob'),'restores/alice':{'plot':'2','model':2,'layoutKey':'lot2'}},'bob')
assert io('GET',r+'/restores/alice',user='alice')=={'plot':'2','model':2,'layoutKey':'lot2'}
io('GET',r+'/restores/alice',user='bob',expect=403)
io('GET','/users/alice/homeLayout/lot2',user='bob',expect=403)
io('PATCH',r,{'plots/1':claim(1,'bob')},'bob',403)
io('PATCH',r+'/plots/4',{'lastActive':ms+DAY},'carol',403)
io('PATCH',r+'/plots/4',{'lastActive':stamp},'carol')
io('PATCH',r,{'plots/7':{**claim(7,'alice'),'layoutKey':'lot2'},'restores/alice':None},'alice')
assert io('GET','/users/alice/homeLayout/lot2',user='alice')=={'chair':[0.42,0.5]}
assert io('GET',r+'/plots/7',user='alice')['layoutKey']=='lot2'
print('PASS Firebase emulator: expiry, archive, prior layout, owner-only access, duplicate and early claims denied')

# The new model survives expiration and recovery, including an older private layout.
io('PATCH',r+'/plots/4',{'model':19,'lastActive':ms-70*DAY})
io('PATCH',r,{'plots/4':claim(4,'dora',18),'restores/carol':{'plot':'4','model':19,'layoutKey':'lot4'}},'dora')
io('PATCH',r,{'plots/9':{**claim(9,'carol',19),'layoutKey':'lot4'},'restores/carol':None},'carol')
assert io('GET',r+'/plots/9',user='carol')['model']==19
assert io('GET',r+'/plots/9',user='carol')['layoutKey']=='lot4'
print('PASS Firebase emulator: 10 new models, current users protected, new purchase and recovery')
