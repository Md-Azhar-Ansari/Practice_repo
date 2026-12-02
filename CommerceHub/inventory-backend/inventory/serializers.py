from rest_framework import serializers
from .models import Product
from .services import is_in_stock
class ProductSerializer(serializers.ModelSerializer):
    available = serializers.SerializerMethodField()
    class Meta:
        model = Product
        fields = ["id", "name", "price", "stock", "available"]
    def get_available(self, product):
        return is_in_stock(product)
