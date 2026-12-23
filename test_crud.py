import json,uuid
from pathlib import Path
from test_api import call,evidence
tag=str(uuid.uuid4())[:8]
created=[]
def create(resource,payload):
    row=call('POST','/api/'+resource,payload)
    created.append((resource,row['id']))
    call('GET',f"/api/{resource}/{row['id']}")
    changes={
      'countries':{'name':'Тест обновлён '+tag},
      'destinations':{'city':'Тест обновлён '+tag},
      'tour-groups':{'name':'Тест обновлён '+tag},
      'tours':{'days':3}, 'price-lists':{'valid_on':'2099-12-31'},
      'price-items':{'price':101}, 'clients':{'full_name':'Тест обновлён '+tag},
      'employees':{'full_name':'Тест обновлён '+tag}, 'bookings':{'status':'paid'},
      'booking-items':{'quantity':2}, 'payments':{'amount':101}
    }
    call('PUT',f"/api/{resource}/{row['id']}",changes[resource])
    return row['id']
try:
    country=create('countries',{'name':'Тест '+tag})
    destination=create('destinations',{'city':'Тест '+tag,'country_id':country})
    group=create('tour-groups',{'name':'Тест '+tag})
    tour=create('tours',{'title':'Тест '+tag,'days':2,'destination_id':destination,'group_id':group})
    price_list=create('price-lists',{'valid_on':'2099-12-31'})
    create('price-items',{'price_list_id':price_list,'tour_id':tour,'price':100})
    client=create('clients',{'full_name':'Тест '+tag,'phone':'+70000000000','email':tag+'@example.com'})
    employee=create('employees',{'full_name':'Тест '+tag})
    booking=create('bookings',{'client_id':client,'employee_id':employee,'status':'new'})
    create('booking-items',{'booking_id':booking,'tour_id':tour,'quantity':1,'unit_price':100})
    create('payments',{'booking_id':booking,'amount':100})
    call('PUT',f'/api/tours/{tour}',{'days':3})
    call('PUT',f'/api/countries/{country}',{'name':'Тест изменён '+tag})
finally:
    for resource,id in reversed(created):
        call('DELETE',f'/api/{resource}/{id}')
Path(__file__).with_name('crud-results.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2),encoding='utf8')
print('CRUD запросов:',len(evidence))
