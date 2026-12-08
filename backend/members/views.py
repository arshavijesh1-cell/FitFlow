
from rest_framework import viewsets, generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.authtoken.models import Token

from .models import Member
from .serializers import MemberSerializer, RegisterSerializer
from .permissions import IsAdminOrOwnMember


class CurrentUserView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response({
            "username": request.user.username,
            "first_name": request.user.first_name,
            "is_staff": request.user.is_staff,
        })



class MemberViewSet(viewsets.ModelViewSet):

    serializer_class = MemberSerializer
    permission_classes = [IsAdminOrOwnMember]

    def get_queryset(self):

        if self.request.user.is_staff:
            return Member.objects.all()

        return Member.objects.filter(user=self.request.user)


class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        member = serializer.save()

        return Response(
            {
                "message": "Registration successful!",
                "member_id": member.id,
                "username": member.user.username
            },
            status=status.HTTP_201_CREATED
        )


class LogoutView(APIView):

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):

        Token.objects.filter(user=request.user).delete()

        return Response(
            {"message": "Logout successful!"},
            status=status.HTTP_200_OK
        )
