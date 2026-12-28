import os,sys,secrets
os.environ["DJANGO_ALLOW_ASYNC_UNSAFE"]="true"  # Single-user WASM runtime, synchronous calls only.
sys.path.insert(0,os.getcwd())
from django.conf import settings
settings.configure(SECRET_KEY=secrets.token_urlsafe(40),ALLOWED_HOSTS=['testserver'],
 INSTALLED_APPS=['store'],ROOT_URLCONF='store.urls',USE_TZ=True,TIME_ZONE='UTC',USE_I18N=False,
 DATABASES={'default':{'ENGINE':'django.db.backends.sqlite3','NAME':':memory:'}},
 SESSION_ENGINE='django.contrib.sessions.backends.signed_cookies',
 MIDDLEWARE=['django.contrib.sessions.middleware.SessionMiddleware','django.middleware.csrf.CsrfViewMiddleware'],
 TEMPLATES=[{'BACKEND':'django.template.backends.django.DjangoTemplates','APP_DIRS':True}])
import django,json
django.setup()
from django.db import connection
from store.models import Product,Category
with connection.schema_editor() as schema:
 schema.create_model(Category)
 schema.create_model(Product)
for r in json.load(open('demo.json')):
 f=r['fields']
 if r['model']=='store.category':
  Category.objects.create(pk=r['pk'],**f)
 else:
  f.pop('created_at',None)
  f.pop('updated_at',None)
  f['category_id']=f.pop('category')
  Product.objects.create(pk=r['pk'],**f)
from django.test import Client
client=Client(enforce_csrf_checks=True)
def render(path='',token=''):
 if path:
  assert client.post(path,{'csrfmiddlewaretoken':token}).status_code==302
 response=client.get('/')
 assert response.status_code==200
 return response.content.decode()
