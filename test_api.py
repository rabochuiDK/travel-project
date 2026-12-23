import json, urllib.request, urllib.error, uuid
from pathlib import Path
BASE='http://127.0.0.1:6868'
evidence=[]
def call(method,path,body=None):
    data=json.dumps(body).encode() if body is not None else None
    req=urllib.request.Request(BASE+path,data=data,method=method,headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=20) as r:
        raw=r.read()
        try: result=json.loads(raw)
        except (ValueError,UnicodeDecodeError): result=raw.decode('utf8',errors='replace')[:120]
        evidence.append({'method':method,'path':path,'status':r.status,'result':result})
        return result
def main():
    call('GET','/')
    tours=call('GET','/api/tours?size=10&page=1')
    assert tours['count']>=1
    tour_id=tours['rows'][0]['id']
    for suffix in ['groupname','group','destination','country','prices','bookings']:
        call('GET',f'/api/tours/{tour_id}/{suffix}')
    name='Проверка '+str(uuid.uuid4())
    row=call('POST','/api/countries',{'name':name})
    try:
        call('GET',f"/api/countries/{row['id']}")
        call('PUT',f"/api/countries/{row['id']}",{'name':name+' изменено'})
    finally:
        call('DELETE',f"/api/countries/{row['id']}")
    call('GET','/api-docs/')
    spec=call('GET','/openapi.json')
    assert len(spec['components']['schemas'])>=11
    assert '/api/tours/{id}/group' in spec['paths']
    out=Path(__file__).with_name('api-results.json')
    out.write_text(json.dumps(evidence,ensure_ascii=False,indent=2),encoding='utf8')
    print('Проверено HTTP-запросов:',len(evidence))
if __name__=='__main__': main()
