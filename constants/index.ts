
// ============================================================================
// TYPE DEFINITIONS
// Defines the shape of the data objects used throughout the application.
// ============================================================================

export interface User {
    uid: string;
    email: string | null;
}

export interface Client {
    name: string;
    address: string;
    contact: string;
}

export interface Item {
    description: string;
    rate: number;
}

export interface InvoiceItem extends Item {
    quantity: number;
    amount: number;
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    invoiceDate: string; // Using ISO string format for dates: "YYYY-MM-DDTHH:mm:ss.sssZ"
    status: 'paid' | 'unpaid'; // Overdue is a derived status, not stored
    totalAmount: number;
    shipper: Client;
    consignee: Client;
    items: InvoiceItem[];
    createdBy: string; // Corresponds to a User's uid
    createdAt: string;
}


// ============================================================================
// DEMO DATA
// Placeholder data to simulate a database for frontend development.
// ============================================================================

export const DEMO_SHIPPERS: Client[] = [
    { name: 'Global Exports', address: '123 Export Lane, Kolkata', contact: '9876543210' },
    { name: 'Maritime Logistics', address: '789 Ocean Drive, Mumbai', contact: '9988776655' },
    { name: 'Air Cargo Express', address: '321 Airport Rd, Delhi', contact: '9123456789' },
];

export const DEMO_CONSIGNEES: Client[] = [
    { name: 'Import Solutions', address: '456 Import St, Delhi', contact: '8765432109' },
    { name: 'Retail Goods Inc.', address: '101 Market Ave, Chennai', contact: '8877665544' },
    { name: 'National Distributors', address: '212 Warehouse Way, Bengaluru', contact: '8901234567' },
];

export const DEMO_ITEMS: Item[] = [
    { description: 'Standard Container Shipping (20ft)', rate: 2500 },
    { description: 'Large Container Shipping (40ft)', rate: 4500 },
    { description: 'Customs Clearance Fee', rate: 2850 },
    { description: 'Freight Forwarding Service', rate: 1500 },
    { description: 'Warehouse Storage (per day)', rate: 100 },
    { description: 'Refrigerated Container Fee', rate: 1200 },
];

// NOTE: Dates are set strategically to test the "Overdue" logic.
// The logic considers anything "unpaid" and older than 30 days as overdue.
const today = new Date();
const fortyDaysAgo = new Date();
fortyDaysAgo.setDate(today.getDate() - 40);

export const DEMO_INVOICES: Invoice[] = [
    {
        id: 'inv_001',
        invoiceNumber: 'INV-2025-0001',
        invoiceDate: new Date('2025-08-10T10:00:00Z').toISOString(),
        status: 'paid',
        totalAmount: 7850.00,
        shipper: DEMO_SHIPPERS[0],
        consignee: DEMO_CONSIGNEES[0],
        items: [
            { description: 'Standard Container Shipping (20ft)', quantity: 2, rate: 2500, amount: 5000 },
            { description: 'Customs Clearance Fee', quantity: 1, rate: 2850, amount: 2850 },
        ],
        createdBy: 'mock-admin-uid',
        createdAt: new Date('2025-08-10T10:00:00Z').toISOString(),
    },
    {
        id: 'inv_002',
        invoiceNumber: 'INV-2025-0002',
        invoiceDate: fortyDaysAgo.toISOString(), // This will be OVERDUE
        status: 'unpaid',
        totalAmount: 6000.00,
        shipper: DEMO_SHIPPERS[1],
        consignee: DEMO_CONSIGNEES[1],
        items: [
            { description: 'Large Container Shipping (40ft)', quantity: 1, rate: 4500, amount: 4500 },
            { description: 'Freight Forwarding Service', quantity: 1, rate: 1500, amount: 1500 },
        ],
        createdBy: 'mock-employee-uid',
        createdAt: fortyDaysAgo.toISOString(),
    },
    {
        id: 'inv_003',
        invoiceNumber: 'INV-2025-0003',
        invoiceDate: new Date().toISOString(), // This is recent, so just "Unpaid"
        status: 'unpaid',
        totalAmount: 1400.00,
        shipper: DEMO_SHIPPERS[2],
        consignee: DEMO_CONSIGNEES[2],
        items: [
            { description: 'Warehouse Storage (per day)', quantity: 2, rate: 100, amount: 200 },
            { description: 'Refrigerated Container Fee', quantity: 1, rate: 1200, amount: 1200 },
        ],
        createdBy: 'mock-employee-uid',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'inv_004',
        invoiceNumber: 'INV-2025-0004',
        invoiceDate: new Date('2025-09-01T12:00:00Z').toISOString(),
        status: 'paid',
        totalAmount: 5000.00,
        shipper: DEMO_SHIPPERS[0],
        consignee: DEMO_CONSIGNEES[2],
        items: [
            { description: 'Standard Container Shipping (20ft)', quantity: 2, rate: 2500, amount: 5000 },
        ],
        createdBy: 'mock-admin-uid',
        createdAt: new Date('2025-09-01T12:00:00Z').toISOString(),
    },
];
