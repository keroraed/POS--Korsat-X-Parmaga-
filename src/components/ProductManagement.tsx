import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Package, Plus, Search, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CategoryManagement from "./CategoryManagement";

interface Category {
  id: string;
  name: string;
  description?: string;
  color: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
}

const ProductManagement = () => {
  const [categories, setCategories] = useState<Category[]>([
    { id: "1", name: "سندوتشات", color: "#EF4444" },
    { id: "2", name: "حواوشي", color: "#F59E0B" },
    { id: "3", name: "مكرونات", color: "#8B5CF6" },
    { id: "4", name: "أرز", color: "#10B981" },
    { id: "5", name: "إضافات", color: "#3B82F6" },
    { id: "6", name: "طلبات", color: "#EC4899" },
    { id: "7", name: "وجبات", color: "#06B6D4" },
    { id: "8", name: "حلو", color: "#84CC16" },
    { id: "9", name: "عروض خاصة", color: "#DC2626" },
  ]);

  const [products, setProducts] = useState<Product[]>([
    // سندوتشات
    {
      id: "1",
      name: "كابوس (كبدة – قلب – كلاوي في عيش بلدي)",
      price: 20,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "2",
      name: "كبدة اسكندراني فينو",
      price: 15,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "3",
      name: "كبدة اسكندراني بلدي",
      price: 15,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "4",
      name: "كبدة ردة",
      price: 17,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "5",
      name: "كبدة عربي",
      price: 10,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "6",
      name: "سجق خلطة",
      price: 17,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "7",
      name: "سجق مشوي",
      price: 17,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "8",
      name: "كفتة حاتي",
      price: 20,
      stock: 50,
      category: "سندوتشات",
    },
    {
      id: "9",
      name: "جمبري كبير",
      price: 54,
      stock: 30,
      category: "سندوتشات",
    },
    {
      id: "10",
      name: "جمبري صغير",
      price: 42,
      stock: 30,
      category: "سندوتشات",
    },
    {
      id: "11",
      name: "فيليه",
      price: 38,
      stock: 30,
      category: "سندوتشات",
    },
    {
      id: "12",
      name: "كاليماري",
      price: 38,
      stock: 30,
      category: "سندوتشات",
    },
    {
      id: "13",
      name: "بطاطس",
      price: 15,
      stock: 100,
      category: "سندوتشات",
    },
    // حواوشي
    {
      id: "14",
      name: "حواوشي لحمة (كبير)",
      price: 20,
      stock: 40,
      category: "حواوشي",
    },
    {
      id: "15",
      name: "حواوشي لحمة (صغير)",
      price: 15,
      stock: 40,
      category: "حواوشي",
    },
    {
      id: "16",
      name: "حواوشي لحمة موزاريلا",
      price: 15,
      stock: 30,
      category: "حواوشي",
    },
    {
      id: "17",
      name: "حواوشي لحمة بسطرمة",
      price: 17,
      stock: 30,
      category: "حواوشي",
    },
    {
      id: "18",
      name: "حواوشي كبداية",
      price: 10,
      stock: 25,
      category: "حواوشي",
    },
    // مكرونات
    {
      id: "19",
      name: "مكرونة خضار",
      price: 25,
      stock: 40,
      category: "مكرونات",
    },
    {
      id: "20",
      name: "مكرونة بالكبدة",
      price: 35,
      stock: 40,
      category: "مكرونات",
    },
    {
      id: "21",
      name: "مكرونة سجق",
      price: 40,
      stock: 40,
      category: "مكرونات",
    },
    {
      id: "22",
      name: "مكرونة كفتة حاتي",
      price: 40,
      stock: 40,
      category: "مكرونات",
    },
    {
      id: "23",
      name: "مكرونة ميكس كبدة وسجق",
      price: 45,
      stock: 30,
      category: "مكرونات",
    },
    {
      id: "24",
      name: "مكرونة بالجمبري",
      price: 75,
      stock: 25,
      category: "مكرونات",
    },
    {
      id: "25",
      name: "ريزو جمبري",
      price: 95,
      stock: 20,
      category: "مكرونات",
    },
    // أرز
    {
      id: "26",
      name: "أرز بالكبدة",
      price: 35,
      stock: 40,
      category: "أرز",
    },
    {
      id: "27",
      name: "أرز بالسجق",
      price: 40,
      stock: 40,
      category: "أرز",
    },
    {
      id: "28",
      name: "أرز بالكفتة",
      price: 45,
      stock: 40,
      category: "أرز",
    },
    // طلبات (بالوزن)
    {
      id: "29",
      name: "1/4 كبدة ردة",
      price: 60,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "30",
      name: "1/2 كبدة ردة",
      price: 110,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "31",
      name: "1 كيلو كبدة ردة",
      price: 200,
      stock: 10,
      category: "طلبات",
    },
    {
      id: "32",
      name: "1/4 كبدة فيريال",
      price: 120,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "33",
      name: "1/4 كبدة اسكندراني",
      price: 60,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "34",
      name: "1/2 كبدة اسكندراني",
      price: 110,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "35",
      name: "1/4 سجق خلطة",
      price: 120,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "36",
      name: "1/4 كفتة حاتي",
      price: 120,
      stock: 20,
      category: "طلبات",
    },
    {
      id: "37",
      name: "1/2 كفتة حاتي",
      price: 200,
      stock: 15,
      category: "طلبات",
    },
    // وجبات
    {
      id: "38",
      name: "وجبة سمك فيليه",
      price: 115,
      stock: 20,
      category: "وجبات",
    },
    {
      id: "39",
      name: "وجبة جمبري",
      price: 160,
      stock: 15,
      category: "وجبات",
    },
    {
      id: "40",
      name: "وجبة سي فود",
      price: 140,
      stock: 20,
      category: "وجبات",
    },
    // إضافات
    {
      id: "41",
      name: "باكيت بطاطس",
      price: 17,
      stock: 100,
      category: "إضافات",
    },
    {
      id: "42",
      name: "علبة مخلل",
      price: 5,
      stock: 150,
      category: "إضافات",
    },
    {
      id: "43",
      name: "علبة طحينة",
      price: 5,
      stock: 150,
      category: "إضافات",
    },
    {
      id: "44",
      name: "علبة سلطة",
      price: 5,
      stock: 150,
      category: "إضافات",
    },
    {
      id: "45",
      name: "علبة باذنجان",
      price: 5,
      stock: 150,
      category: "إضافات",
    },
    // حلو
    {
      id: "46",
      name: "سكلانس",
      price: 12,
      stock: 50,
      category: "حلو",
    },
    // عروض خاصة
    {
      id: "47",
      name: "عرض البرنس",
      price: 50,
      stock: 30,
      category: "عروض خاصة",
    },
    {
      id: "48",
      name: "عرض السنجل",
      price: 55,
      stock: 30,
      category: "عروض خاصة",
    },
    {
      id: "49",
      name: "عرض الأنتيم",
      price: 110,
      stock: 20,
      category: "عروض خاصة",
    },
    {
      id: "50",
      name: "عرض الصحاب",
      price: 110,
      stock: 20,
      category: "عروض خاصة",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.price) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }

    const newProduct: Product = {
      id: editingProduct ? editingProduct.id : Date.now().toString(),
      name: formData.name,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock) || 0,
      category: formData.category,
    };

    if (editingProduct) {
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? newProduct : p)),
      );
      toast({
        title: "تم تحديث المنتج",
        description: `تم تحديث ${newProduct.name} بنجاح`,
      });
    } else {
      setProducts([...products, newProduct]);
      toast({
        title: "تم إضافة المنتج",
        description: `تم إضافة ${newProduct.name} بنجاح`,
      });
    }

    setIsDialogOpen(false);
    setEditingProduct(null);
    setFormData({ name: "", price: "", stock: "", category: "" });
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      stock: product.stock.toString(),
      category: product.category || "",
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    toast({
      title: "تم حذف المنتج",
      description: "تم حذف المنتج بنجاح",
    });
  };

  const filteredProducts = products.filter(
    (product) =>
      (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategory === "all" || product.category === selectedCategory),
  );

  const getCategoryColor = (categoryName: string) => {
    const category = categories.find((c) => c.name === categoryName);
    return category?.color || "#6B7280";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-blue-800">إدارة المنتجات</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              onClick={() => {
                setEditingProduct(null);
                setFormData({
                  name: "",
                  price: "",
                  stock: "",
                  category: "",
                });
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              إضافة منتج جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md" dir="rtl">
            <DialogHeader>
              <DialogTitle>
                {editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-right">
                  اسم المنتج *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="أدخل اسم المنتج"
                  required
                />
              </div>
              <div>
                <Label htmlFor="price" className="text-right">
                  السعر *
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <Label htmlFor="stock" className="text-right">
                  الكمية المتوفرة
                </Label>
                <Input
                  id="stock"
                  type="number"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: e.target.value })
                  }
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-right mb-2 block">
                  الفئة
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الفئة" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.name}>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: category.color }}
                          />
                          {category.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500"
                >
                  {editingProduct ? "تحديث" : "إضافة"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Category Management */}
      <CategoryManagement
        categories={categories}
        onCategoriesUpdate={setCategories}
      />

      {/* Search and Filter */}
      <Card className="bg-white/60 backdrop-blur-sm border-blue-100">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث عن المنتجات..."
                className="pr-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="جميع الفئات" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الفئات</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.name}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      {category.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            className="bg-white/80 backdrop-blur-sm border-blue-100 hover:shadow-lg transition-all duration-200"
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg text-gray-800">
                  {product.name}
                </CardTitle>
                {product.category && (
                  <Badge
                    variant="secondary"
                    className="text-xs text-white border-0"
                    style={{
                      backgroundColor: getCategoryColor(product.category),
                    }}
                  >
                    {product.category}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">السعر:</span>
                <span className="font-bold text-blue-600">
                  {product.price} ج.م
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">المخزون:</span>
                <Badge variant={product.stock > 10 ? "default" : "destructive"}>
                  {product.stock}
                </Badge>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(product)}
                  className="flex-1"
                >
                  <Edit className="w-3 h-3 mr-1" />
                  تعديل
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(product.id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <Card className="bg-white/60 backdrop-blur-sm border-blue-100">
          <CardContent className="text-center py-12">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">لا توجد منتجات متاحة</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProductManagement;
