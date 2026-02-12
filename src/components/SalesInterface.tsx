import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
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
import { Label } from "@/components/ui/label";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  Receipt,
  User,
  UserPlus,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Customer } from "./CustomerManagement";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

const SalesInterface = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: "1",
      name: "أحمد محمد",
      phone: "01012345678",
      address: "القاهرة، مصر الجديدة",
      email: "ahmed@example.com",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "محمود علي",
      phone: "01023456789",
      address: "الجيزة، المهندسين",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isCustomerDialogOpen, setIsCustomerDialogOpen] = useState(false);
  const [isNewCustomerMode, setIsNewCustomerMode] = useState(false);
  const [newCustomerForm, setNewCustomerForm] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
  });
  const { toast } = useToast();

  // Mock products data - Real Kebdaya Menu
  const mockProducts: Product[] = [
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
  ];

  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    toast({
      title: "تم إضافة المنتج",
      description: `تم إضافة ${product.name} إلى السلة`,
    });
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(cart.filter((item) => item.id !== id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleAddNewCustomer = () => {
    if (!newCustomerForm.name || !newCustomerForm.phone) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال الاسم ورقم الهاتف على الأقل",
        variant: "destructive",
      });
      return;
    }

    const newCustomer: Customer = {
      id: Date.now().toString(),
      ...newCustomerForm,
      createdAt: new Date().toISOString(),
    };

    setCustomers([...customers, newCustomer]);
    setSelectedCustomer(newCustomer);
    setNewCustomerForm({ name: "", phone: "", address: "", email: "" });
    setIsNewCustomerMode(false);
    setIsCustomerDialogOpen(false);

    toast({
      title: "تمت الإضافة",
      description: "تم إضافة العميل بنجاح",
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: "السلة فارغة",
        description: "يرجى إضافة منتجات إلى السلة أولاً",
        variant: "destructive",
      });
      return;
    }

    const now = new Date();
    const invoiceNumber = `INV-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${now.getTime().toString().slice(-4)}`;

    toast({
      title: "تمت عملية البيع بنجاح",
      description: `رقم الفاتورة: ${invoiceNumber} - المبلغ: ${calculateTotal().toFixed(2)} ج.م`,
    });

    setCart([]);
    setSelectedCustomer(null);
  };

  const handlePrint = () => {
    if (cart.length === 0) {
      toast({
        title: "السلة فارغة",
        description: "لا يوجد منتجات للطباعة",
        variant: "destructive",
      });
      return;
    }

    const now = new Date();
    const invoiceNumber = `INV-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${now.getTime().toString().slice(-4)}`;
    const dateTime = now.toLocaleString('ar-EG');

    let receiptContent = `
      <!DOCTYPE html>
      <html dir="rtl">
      <head>
        <meta charset="UTF-8">
        <style>
          @media print {
            body { margin: 0; padding: 0; }
            @page { margin: 5mm; size: 80mm auto; }
          }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Arial', 'Tahoma', sans-serif;
            width: 300px;
            margin: 0 auto;
            padding: 10px;
            color: #000;
            font-size: 13px;
            line-height: 1.5;
          }
          .logo-container {
            text-align: center;
            margin-bottom: 8px;
          }
          .logo-container img {
            width: 90px;
            height: 90px;
            object-fit: contain;
          }
          .header {
            text-align: center;
            padding-bottom: 8px;
            margin-bottom: 8px;
            border-bottom: 2px dashed #000;
          }
          .header h1 {
            font-size: 18px;
            margin-bottom: 2px;
          }
          .header .subtitle {
            font-size: 11px;
            color: #555;
          }
          .divider {
            border: none;
            border-top: 1px dashed #000;
            margin: 8px 0;
          }
          .info-row {
            display: flex;
            justify-content: space-between;
            font-size: 12px;
            margin-bottom: 3px;
          }
          .customer-info {
            padding: 6px 0;
            font-size: 12px;
          }
          .customer-info p {
            margin-bottom: 2px;
          }
          .items {
            width: 100%;
            border-collapse: collapse;
            margin: 8px 0;
            font-size: 12px;
          }
          .items th {
            border-bottom: 2px solid #000;
            border-top: 2px solid #000;
            padding: 5px 3px;
            text-align: right;
            font-weight: bold;
          }
          .items td {
            padding: 4px 3px;
            text-align: right;
            border-bottom: 1px dashed #ccc;
          }
          .total-section {
            border-top: 2px solid #000;
            padding-top: 8px;
            margin-top: 4px;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            font-size: 16px;
            font-weight: bold;
            padding: 4px 0;
          }
          .footer {
            text-align: center;
            margin-top: 12px;
            padding-top: 8px;
            border-top: 2px dashed #000;
            font-size: 12px;
          }
          .footer p {
            margin-bottom: 3px;
          }
          .footer .thanks {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 4px;
          }
        </style>
      </head>
      <body>
        <div class="logo-container">
          <img src="/logo.png" alt="كبداية" />
        </div>
        <div class="header">
          <h1>كبداية</h1>
          <p class="subtitle">KEBDA & SGOA Restaurant</p>
        </div>
        <hr class="divider" />
        <div class="info-row">
          <span>فاتورة رقم:</span>
          <span>${invoiceNumber}</span>
        </div>
        <div class="info-row">
          <span>التاريخ:</span>
          <span>${dateTime}</span>
        </div>
    `;

    if (selectedCustomer) {
      receiptContent += `
        <hr class="divider" />
        <div class="customer-info">
          <p><strong>العميل:</strong> ${selectedCustomer.name}</p>
        </div>
      `;
    }

    receiptContent += `
        <hr class="divider" />
        <table class="items">
          <thead>
            <tr>
              <th>الصنف</th>
              <th>السعر</th>
              <th>الكمية</th>
              <th>الإجمالي</th>
            </tr>
          </thead>
          <tbody>
    `;

    cart.forEach(item => {
      receiptContent += `
            <tr>
              <td>${item.name}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>${item.quantity}</td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
      `;
    });

    receiptContent += `
          </tbody>
        </table>
        <div class="total-section">
          <div class="total-row">
            <span>الإجمالي:</span>
            <span>${calculateTotal().toFixed(2)} ج.م</span>
          </div>
        </div>
        <div class="footer">
          <p class="thanks">شكراً لزيارتكم ❤️</p>
          <p>نتمنى لكم وجبة شهية</p>
          <hr class="divider" />
          <p style="font-size: 11px;">العنوان: أسيوط – شارع المحافظة قدام راية ماركت</p>
          <p style="font-size: 12px; font-weight: bold; margin-top: 4px;">اطلب دلوقتي: 01090306072</p>
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(receiptContent);
      printWindow.document.close();
      printWindow.onload = () => {
        printWindow.print();
      };
    }

    toast({
      title: "جاري الطباعة",
      description: "تم فتح نافذة الطباعة",
    });
  };

  const categories = Array.from(new Set(mockProducts.map((p) => p.category)));

  const filteredProducts = mockProducts.filter(
    (product) =>
      product.category === selectedCategory &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Main Sales Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Products Grid */}
          <Card className="bg-white/60 backdrop-blur-sm border-blue-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Search className="w-5 h-5" />
                {selectedCategory ? `منتجات ${selectedCategory}` : "الفئات"}
              </CardTitle>
              {selectedCategory ? (
                <div className="flex flex-col sm:flex-row gap-2 mt-2">
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="ابحث عن المنتجات..."
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedCategory(null);
                      setSearchTerm("");
                    }}
                    className="border-blue-200 hover:bg-blue-50"
                  >
                    عرض الفئات
                  </Button>
                </div>
              ) : null}
            </CardHeader>
            <CardContent>
              {selectedCategory ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <Card
                        key={product.id}
                        className="cursor-pointer hover:shadow-lg transition-all duration-200 border-blue-100 hover:border-blue-300"
                        onClick={() => addToCart(product)}
                      >
                        <CardContent className="p-4 text-center">
                          <h3 className="font-semibold text-gray-800 mb-2">
                            {product.name}
                          </h3>
                          <p className="text-lg font-bold text-blue-600 mb-2">
                            {product.price} ج.م
                          </p>
                          <Badge variant="secondary" className="text-xs">
                            متوفر: {product.stock}
                          </Badge>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full text-center text-gray-500 py-8">
                      لا توجد منتجات مطابقة في هذه الفئة
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map((category) => {
                    const count = mockProducts.filter(
                      (product) => product.category === category,
                    ).length;

                    return (
                      <Card
                        key={category}
                        className="cursor-pointer hover:shadow-lg transition-all duration-200 border-blue-100 hover:border-blue-300"
                        onClick={() => {
                          setSelectedCategory(category);
                          setSearchTerm("");
                        }}
                      >
                        <CardContent className="p-4 text-center">
                          <h3 className="font-semibold text-gray-800 mb-2">
                            {category}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {count} منتج
                          </Badge>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Cart Section */}
        <div className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-blue-100 sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Receipt className="w-5 h-5" />
                سلة المشتريات
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">السلة فارغة</p>
              ) : (
                <>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">
                            {item.name}
                          </h4>
                          <p className="text-sm text-blue-600">
                            {item.price} ج.م
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    {/* Customer Selection */}
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <Dialog open={isCustomerDialogOpen} onOpenChange={setIsCustomerDialogOpen}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full border-purple-200 hover:bg-purple-100"
                            onClick={() => setIsNewCustomerMode(false)}
                          >
                            <User className="w-4 h-4 ml-2" />
                            {selectedCustomer ? selectedCustomer.name : "اختر العميل"}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px]" dir="rtl">
                          <DialogHeader>
                            <DialogTitle>
                              {isNewCustomerMode ? "إضافة عميل جديد" : "اختيار العميل"}
                            </DialogTitle>
                          </DialogHeader>
                          {!isNewCustomerMode ? (
                            <div className="space-y-4">
                              <Select
                                value={selectedCustomer?.id || ""}
                                onValueChange={(value) => {
                                  const customer = customers.find(c => c.id === value);
                                  setSelectedCustomer(customer || null);
                                  setIsCustomerDialogOpen(false);
                                }}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="اختر عميل" />
                                </SelectTrigger>
                                <SelectContent>
                                  {customers.map((customer) => (
                                    <SelectItem key={customer.id} value={customer.id}>
                                      {customer.name} - {customer.phone}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  className="flex-1"
                                  onClick={() => setIsNewCustomerMode(true)}
                                >
                                  <UserPlus className="w-4 h-4 ml-2" />
                                  إضافة عميل جديد
                                </Button>
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedCustomer(null);
                                    setIsCustomerDialogOpen(false);
                                  }}
                                >
                                  بدون عميل
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="customer-name">الاسم *</Label>
                                <Input
                                  id="customer-name"
                                  value={newCustomerForm.name}
                                  onChange={(e) =>
                                    setNewCustomerForm({ ...newCustomerForm, name: e.target.value })
                                  }
                                  placeholder="اسم العميل"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="customer-phone">رقم الهاتف *</Label>
                                <Input
                                  id="customer-phone"
                                  value={newCustomerForm.phone}
                                  onChange={(e) =>
                                    setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })
                                  }
                                  placeholder="01xxxxxxxxx"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="customer-address">العنوان</Label>
                                <Input
                                  id="customer-address"
                                  value={newCustomerForm.address}
                                  onChange={(e) =>
                                    setNewCustomerForm({ ...newCustomerForm, address: e.target.value })
                                  }
                                  placeholder="عنوان العميل"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="customer-email">البريد الإلكتروني</Label>
                                <Input
                                  id="customer-email"
                                  type="email"
                                  value={newCustomerForm.email}
                                  onChange={(e) =>
                                    setNewCustomerForm({ ...newCustomerForm, email: e.target.value })
                                  }
                                  placeholder="email@example.com"
                                />
                              </div>
                              <div className="flex gap-2 justify-end">
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    setIsNewCustomerMode(false);
                                    setNewCustomerForm({ name: "", phone: "", address: "", email: "" });
                                  }}
                                >
                                  رجوع
                                </Button>
                                <Button
                                  onClick={handleAddNewCustomer}
                                  className="bg-gradient-to-r from-blue-500 to-purple-500"
                                >
                                  إضافة
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      {selectedCustomer && (
                        <div className="mt-2 text-xs text-gray-600">
                          <p>الهاتف: {selectedCustomer.phone}</p>
                          {selectedCustomer.address && <p>العنوان: {selectedCustomer.address}</p>}
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>الإجمالي:</span>
                      <span className="text-blue-600">
                        {calculateTotal().toFixed(2)} ج.م
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="border-blue-200 hover:bg-blue-50"
                        onClick={handlePrint}
                      >
                        <Printer className="w-4 h-4 mr-2" />
                        طباعة
                      </Button>
                      <Button
                        onClick={handleCheckout}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                      >
                        إتمام البيع
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SalesInterface;
