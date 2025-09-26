from django.db import models

class Farmer(models.Model):
    # CORRECTED: Changed from AutoField to BigIntegerField to accept user input
    farmer_id = models.BigIntegerField(primary_key=True)
    
    name = models.CharField(max_length=100)
    phoneno = models.CharField(max_length=15, unique=True)
    pref_lang = models.CharField(max_length=20, default='english')
    region = models.CharField(max_length=50, blank=True, null=True)
    land_size = models.FloatField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        # This line is excellent - it correctly links the model to your existing table
        db_table = 'FARMERS'

    def __str__(self):
        return self.name
