from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse

urlpatterns = [
    path('', lambda request: HttpResponse("✅ API is running successfully!")),
    path('admin/', admin.site.urls),
    path('api/', include('enquiry.urls')),
    path('api/accounts/', include('accounts.urls')),
]
