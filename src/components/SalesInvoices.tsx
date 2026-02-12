import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Receipt, FileText, Calendar, User, Printer } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface SaleInvoice {
  id: string;
  invoiceNumber: string;
  date: string;
  time: string;
  items: CartItem[];
  total: number;
  cashier: string;
}

const SalesInvoices = () => {
  const [selectedInvoice, setSelectedInvoice] = useState<SaleInvoice | null>(
    null,
  );
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);

  const handlePrintInvoice = (invoice: SaleInvoice) => {
    const dateTime = `${invoice.date} ${invoice.time}`;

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
          <span>${invoice.invoiceNumber}</span>
        </div>
        <div class="info-row">
          <span>التاريخ:</span>
          <span>${dateTime}</span>
        </div>
        <div class="info-row">
          <span>البائع:</span>
          <span>${invoice.cashier}</span>
        </div>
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

    invoice.items.forEach(item => {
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
            <span>${invoice.total.toFixed(2)} ج.م</span>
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
  };

  // Mock data - in a real app this would come from a database or API
  const mockSalesInvoices: SaleInvoice[] = [
    {
      id: "1",
      invoiceNumber: "INV-20241202-1234",
      date: "2024-12-02",
      time: "14:30",
      items: [
        { id: "1", name: "كوكا كولا", price: 2.5, quantity: 2 },
        { id: "2", name: "شيبس", price: 1.5, quantity: 1 },
      ],
      total: 6.5,
      cashier: "البائع الرئيسي",
    },
    {
      id: "2",
      invoiceNumber: "INV-20241202-1235",
      date: "2024-12-02",
      time: "15:45",
      items: [
        { id: "3", name: "شوكولاتة", price: 3.0, quantity: 3 },
        { id: "4", name: "عصير برتقال", price: 4.0, quantity: 1 },
      ],
      total: 13.0,
      cashier: "البائع الرئيسي",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/60 backdrop-blur-sm border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <FileText className="w-6 h-6" />
            فواتير المبيعات
          </CardTitle>
          <p className="text-sm text-gray-600">
            إجمالي الفواتير: {mockSalesInvoices.length} فاتورة
          </p>
        </CardHeader>
      </Card>

      {/* Sales Invoices List */}
      <Card className="bg-white/60 backdrop-blur-sm border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Receipt className="w-5 h-5" />
            قائمة الفواتير ({mockSalesInvoices.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mockSalesInvoices.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Receipt className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>لا توجد فواتير مبيعات حتى الآن</p>
              <p className="text-sm mt-2">
                ستظهر الفواتير هنا بعد إتمام عمليات البيع
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {mockSalesInvoices.map((invoice) => (
                <Card
                  key={invoice.id}
                  className="border-blue-200 hover:shadow-md transition-all duration-200 cursor-pointer"
                  onClick={() => {
                    setSelectedInvoice(invoice);
                    setIsInvoiceDialogOpen(true);
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className="text-blue-600 border-blue-300"
                          >
                            {invoice.invoiceNumber}
                          </Badge>
                          <span className="text-sm text-gray-600">
                            {invoice.items.length} منتج
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {invoice.date} - {invoice.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {invoice.cashier}
                          </div>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-lg font-bold text-blue-600">
                          {invoice.total.toFixed(2)} ج.م
                        </div>
                        <Button variant="ghost" size="sm" className="mt-1">
                          عرض التفاصيل
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Invoice Details Dialog */}
      <Dialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen}>
        <DialogContent
          className="max-w-4xl max-h-[90vh] overflow-y-auto"
          dir="rtl"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              تفاصيل الفاتورة {selectedInvoice?.invoiceNumber}
            </DialogTitle>
          </DialogHeader>

          {selectedInvoice && (
            <div className="space-y-6">
              {/* Invoice Header */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-blue-50 rounded-lg">
                <div>
                  <span className="text-sm text-gray-600">رقم الفاتورة</span>
                  <p className="font-semibold">
                    {selectedInvoice.invoiceNumber}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">التاريخ</span>
                  <p className="font-semibold">{selectedInvoice.date}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">الوقت</span>
                  <p className="font-semibold">{selectedInvoice.time}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">البائع</span>
                  <p className="font-semibold">{selectedInvoice.cashier}</p>
                </div>
              </div>

              {/* Invoice Items */}
              <div>
                <h3 className="text-lg font-semibold mb-4">تفاصيل المنتجات</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">السعر</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">الإجمالي</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedInvoice.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {item.name}
                        </TableCell>
                        <TableCell>{item.price.toFixed(2)} ج.م</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell className="font-semibold">
                          {(item.price * item.quantity).toFixed(2)} ج.م
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Invoice Total */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>المبلغ الإجمالي:</span>
                  <span className="text-blue-600">
                    {selectedInvoice.total.toFixed(2)} ج.م
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4">
                <Button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500" onClick={() => handlePrintInvoice(selectedInvoice)}>
                  <Printer className="w-4 h-4 mr-2" />
                  طباعة الفاتورة
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsInvoiceDialogOpen(false)}
                >
                  إغلاق
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SalesInvoices;
