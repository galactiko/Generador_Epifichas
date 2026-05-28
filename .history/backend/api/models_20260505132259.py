from django.db import models

class UserActionLog(models.Model):
    user = models.CharField(max_length=150, blank=True, null=True)
    action = models.CharField(max_length=255)
    details = models.TextField(blank=True, null=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.timestamp} - {self.user} - {self.action}"

    class Meta:
        ordering = ['-timestamp']
