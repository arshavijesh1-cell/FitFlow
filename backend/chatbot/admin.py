
from django.contrib import admin
from .models import ChatMessage


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'created_at',
    )

    search_fields = ('user__username', 'question')
    list_filter = ('created_at',)
