"""Local browser checks; provider requests are blocked and no emails are sent.
Requires websocket-client. Start the website preview and a Chromium debugging port.
"""
import argparse,json,time,urllib.request,websocket,base64
parser=argparse.ArgumentParser()
parser.add_argument('--base-url',default='http://127.0.0.1:8765')
parser.add_argument('--cdp-url',default='http://127.0.0.1:9338')
args=parser.parse_args()
base_url=args.base_url.rstrip('/')
cdp_url=args.cdp_url.rstrip('/')
req=urllib.request.Request(cdp_url+'/json/new?about:blank',method='PUT')
page=json.load(urllib.request.urlopen(req))
ws=websocket.create_connection(page['webSocketDebuggerUrl'],suppress_origin=True)
seq=0; errors=[]; requests=[]
def call(method,params={}):
 global seq
 seq+=1;ws.send(json.dumps(dict(id=seq,method=method,params=params)))
 while True:
  r=json.loads(ws.recv())
  if r.get('method')=='Runtime.exceptionThrown':errors.append(r)
  if r.get('method')=='Network.requestWillBeSent':requests.append(r['params']['request']['url'])
  if r.get('id')==seq:
   assert 'error' not in r,r
   return r.get('result',{})
def js(expr):
 r=call('Runtime.evaluate',dict(expression=expr,returnByValue=True,awaitPromise=True))
 assert 'exceptionDetails' not in r,r
 return r.get('result',{}).get('value')
def shot(name):
 result=call('Page.captureScreenshot',dict(format='png'))
 open('/tmp/nk-'+name+'.png','wb').write(base64.b64decode(result['data']))
call('Runtime.enable');call('Page.enable')
# Avoid external trackers/booking/fonts while exercising local UI.
call('Network.enable');call('Network.setBlockedURLs',dict(urls=['*posthog.com/*','*googletagmanager.com/*','*cal.com/*','*googleapis.com/*','*gstatic.com/*']))
call('Page.addScriptToEvaluateOnNewDocument',dict(source='Object.defineProperty(navigator,"globalPrivacyControl",{configurable:true,value:false});Object.defineProperty(navigator,"doNotTrack",{configurable:true,value:null})'))
call('Network.setCacheDisabled',dict(cacheDisabled=True))
call('Network.setBlockedURLs',dict(urls=['*posthog.com/*','*googletagmanager.com/*','*cal.eu/*','*cal.com/*','*googleapis.com/*','*gstatic.com/*','*mailerlite.com/*','*google.com/recaptcha/*']))
def navigate(path):
 requests.clear();call('Page.navigate',dict(url=base_url+path));time.sleep(.35)
def third():return [u for u in requests if not u.startswith((base_url+'/','data:'))]
# Reset only our test tab/origin storage before navigation.
navigate('/')
js('localStorage.removeItem("nokmali-consent-v1")')
for lang,path in [('de','/de/'),('en','/')]:
 for w in [320,375,390,430,768,1024,1440]:
  call('Emulation.setDeviceMetricsOverride',dict(width=w,height=900 if w>700 else 812,deviceScaleFactor=1,mobile=w<700))
  navigate(path)
  assert not third(),(path,w,third())
  assert js('!document.querySelector(".nk-consent-banner").hidden')
  assert js('document.documentElement.scrollWidth<=innerWidth')
  assert js('!window.posthog && !window.Cal && !window.gtag')
  js('document.querySelector("[data-action=manage]").click()')
  assert js('document.querySelector(".nk-consent-dialog").open')
  assert js('!document.querySelector("[name=analytics]").checked && !document.querySelector("[name=marketing]").checked')
  assert js('document.querySelector(".nk-consent-dialog").scrollWidth<=document.querySelector(".nk-consent-dialog").clientWidth')
  if w in [375,1440]:shot(f'consent-{lang}-{w}')
  js('document.querySelector(".nk-consent-dialog [data-action=reject]").click()')
  assert not third(),third()
  assert js('!nokmaliConsent.allows("analytics") && !nokmaliConsent.allows("marketing")')
  assert js('JSON.parse(localStorage.getItem("nokmali-consent-v1")).analytics===false')
  navigate(path)
  assert js('document.querySelector(".nk-consent-banner").hidden')
  assert not third(),third()
  js('localStorage.removeItem("nokmali-consent-v1")')
  print('PASS default/reject/remembered consent',lang,w,flush=True)
# Select analytics alone: load only that SDK, keep ad identifiers/URLs out.
navigate('/?utm_source=instagram&utm_campaign=oracle-test&email=private@example.invalid#private')
js('document.querySelector("[data-action=manage]").click();document.querySelector("[name=analytics]").checked=true;document.querySelector(".nk-consent-dialog [data-action=save]").click()');time.sleep(.2)
assert any('posthog.com' in u for u in third()),third()
assert not any('googletagmanager' in u for u in third()),third()
assert js('posthog._i[0][1].persistence')=='memory'
assert js('posthog._i[0][1].autocapture===false && posthog._i[0][1].disable_session_recording===true && posthog._i[0][1].advanced_disable_flags===true')
assert js('posthog._i[0][1].person_profiles')=='never'
assert js('''!JSON.stringify(nokmaliConsent.filterEvent({properties:{email:'private@example.invalid',reflection:'secret','$current_url':location.href,card:'Der Weg'}})).includes('private')''')
assert js('nokmaliConsent.filterEvent({properties:{}}).properties.utm_campaign')=='oracle-test'
# Withdrawal causes reload, purges tracking storage, preserves tool entries.
js('localStorage.setItem("ph_legacy","test");localStorage.setItem("nokmali-parts-of-me","keep");document.querySelector("[data-nk-privacy-settings]").click();document.querySelector(".nk-consent-dialog [data-action=reject]").click()');time.sleep(.5)
requests.clear();navigate('/')
assert not third(),third()
assert js('localStorage.getItem("ph_legacy")===null && localStorage.getItem("nokmali-parts-of-me")==="keep"')
print('PASS analytics-only choice, minimal SDK config, sanitized events, revocation and storage cleanup',flush=True)
# Marketing alone must not create analytics/feature flag SDK.
js('document.querySelector("[data-nk-privacy-settings]").click();document.querySelector("[name=marketing]").checked=true;document.querySelector(".nk-consent-dialog [data-action=save]").click()');time.sleep(.15)
assert any('googletagmanager.com' in u for u in third()),third()
assert not any('posthog.com' in u for u in third()),third()
assert js('dataLayer.some(a=>a[0]==="consent" && a[2].ad_personalization==="denied")')
js('nokmaliConsent.reject()');time.sleep(.4)
print('PASS marketing-only choice and denied personalization',flush=True)
# Expired preference and global privacy signals.
js('localStorage.setItem("nokmali-consent-v1",JSON.stringify({version:1,at:Date.now()-181*86400000,analytics:true,marketing:true}))')
navigate('/')
assert not third(),third()
assert js('!document.querySelector(".nk-consent-banner").hidden')
script=call('Page.addScriptToEvaluateOnNewDocument',dict(source='Object.defineProperty(navigator,"globalPrivacyControl",{value:true})'))
js('localStorage.setItem("nokmali-consent-v1",JSON.stringify({version:1,at:Date.now(),analytics:true,marketing:true}))')
navigate('/')
assert not third(),third()
assert js('!nokmaliConsent.allows("analytics") && !nokmaliConsent.allows("marketing")')
call('Page.removeScriptToEvaluateOnNewDocument',dict(identifier=script['identifier']))
js('localStorage.removeItem("nokmali-consent-v1")')
print('PASS expiry and GPC overrides previous opt-in',flush=True)
# Every tracked public route starts with vendors blocked. Includes legacy URL.
for path in ['/privacy/','/de/datenschutz/','/disable-tracking/','/thank-you/','/de/thank-you/','/tools/reflection/','/blog/','/blog/why-cant-i-finish-what-i-start/','/creativity-coaching/','/de/rauhnaechte/','/de/rauhnaechte/01/','/de/rauhnaechte/orakel/','/rauhnaechte/oracle/']:
 navigate(path)
 assert not third(),(path,third())
 assert js('!!document.querySelector("[data-nk-privacy-settings]")'),path
 print('PASS no pre-consent vendors',path,flush=True)
assert not errors,errors
print('PASS: no JavaScript runtime exceptions')
