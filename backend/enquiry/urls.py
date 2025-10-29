# enquiry/urls.py
from django.urls import path
from .views import EnquiryListCreateView, EnquiryRetrieveUpdateDestroyView

urlpatterns = [
    path('enquiries/', EnquiryListCreateView.as_view(), name='enquiry-list-create'),
    path('enquiries/<int:pk>/', EnquiryRetrieveUpdateDestroyView.as_view(), name='enquiry-detail'),
]
