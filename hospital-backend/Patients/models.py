from django.db import models

class Patient(models.Model):
    patient_id = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=100)
    age = models.IntegerField(default=0)
    gender = models.CharField(default='', max_length=10)
    contact_number = models.CharField(default='', max_length=20)
    email = models.EmailField(default='', blank=True)
    address = models.TextField(default='')

    def __str__(self):
        return f"{self.patient_id} - {self.name}"


class Payment(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    contact_number = models.CharField(default='', max_length=20)
    amount = models.DecimalField(max_digits = 10, decimal_places=2)
    payment_date = models.DateTimeField(auto_now_add= True)
    transaction_id = models.CharField(max_length= 100,unique=True)

    def __str__(self):
        return f"Payment {self.transaction_id} for {self.patient.name}"
