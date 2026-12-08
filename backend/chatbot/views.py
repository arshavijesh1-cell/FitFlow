
import logging

from rest_framework import viewsets, permissions
from rest_framework.response import Response

from .models import ChatMessage
from .serializers import ChatMessageSerializer
from .gemini_service import get_gemini_response


logger = logging.getLogger(__name__)


class ChatMessageViewSet(viewsets.ModelViewSet):

    serializer_class = ChatMessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):

        if self.request.user.is_staff:
            return ChatMessage.objects.all()

        return ChatMessage.objects.filter(
            user=self.request.user
        )

    def create(self, request, *args, **kwargs):

        question = request.data.get('question')

        if not question or not str(question).strip():
            return Response(
                {"error": "Question is required."},
                status=400
            )

        question = str(question).strip()

        try:
            answer = get_gemini_response(question)

            chat = ChatMessage.objects.create(
                user=request.user,
                question=question,
                answer=answer
            )

            serializer = self.get_serializer(chat)

            return Response(
                serializer.data,
                status=201
            )

        except Exception:
            logger.exception("Chatbot API error")

            return Response(
                {
                    "error": "Unable to process your question. Please try again later."
                },
                status=500
            )
