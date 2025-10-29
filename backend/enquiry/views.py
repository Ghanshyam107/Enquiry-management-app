# enquiry/views.py
from rest_framework import generics
from .models import Enquiry
from .serializers import EnquirySerializer
from .permissions import IsAdminForDelete

class EnquiryListCreateView(generics.ListCreateAPIView):
    queryset = Enquiry.objects.all().order_by('-id')
    serializer_class = EnquirySerializer
    # allow everyone to list & create
    permission_classes = [IsAdminForDelete]

class EnquiryRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    permission_classes = [IsAdminForDelete]
