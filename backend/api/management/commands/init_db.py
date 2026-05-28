from django.core.management.base import BaseCommand
from django.contrib.auth.models import User

class Command(BaseCommand):
    help = 'Inicializa la base de datos con admin y datos falsos'

    def handle(self, *args, **kwargs):
        # Crear superusuario
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
            self.stdout.write(self.style.SUCCESS('Admin user created successfully (admin/admin123)'))
        else:
            self.stdout.write(self.style.WARNING('Admin user already exists'))

        pass
