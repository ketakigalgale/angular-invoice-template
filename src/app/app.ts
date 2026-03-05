import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface InvoiceItem {
  name: string;
  description: string;
  quantity: number;
  price: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  @ViewChild('invoice') invoiceElement!: ElementRef;

  company = {
    name: 'Chiefex Technologies',
    address: 'Pune, Maharashtra, India',
    email: 'billing@chiefex.com',
  };

  customer = {
    name: 'Ketaki Galgale',
    organisation: 'Cummins College of Engineering',
    city: 'Pune, India',
  };

  invoiceNumber = 'INV-' + Math.floor(1000 + Math.random() * 9000);
  invoiceDate = new Date().toLocaleDateString();

  items: InvoiceItem[] = [
    {
      name: 'Frontend Development',
      description: 'Angular UI Implementation',
      quantity: 1,
      price: 10000,
    },
    {
      name: 'UI Design',
      description: 'Responsive Layout Design',
      quantity: 1,
      price: 5000,
    },
    {
      name: 'Maintenance',
      description: 'Bug fixes and support',
      quantity: 1,
      price: 2000,
    },
  ];

  get subtotal(): number {
    return this.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }

  get total(): number {
    return this.subtotal;
  }

  formatCurrency(value: number): string {
    return '₹' + value.toLocaleString('en-IN');
  }

  downloadPDF() {
    const element = this.invoiceElement.nativeElement;

    html2canvas(element, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 10, pageWidth, imgHeight);

      pdf.save(`invoice-${this.invoiceNumber}.pdf`);
    });
  }
}

