// ÖRNEK (SAHTE) VERİ
// Buradaki kişiler, TC kimlik numaraları ve telefonlar tamamen uydurmadır.
// Gerçek bir projede bu veriler bir veritabanından (örneğin MongoDB) gelir.

export const policies = [
  {
    _id: "p1",
    policyNumber: "DASK-2024-0001",
    startDate: "2024-01-15",
    endDate: "2025-01-15",
    status: "Aktif",
    holder: {
      name: "Ayşe Örnek",
      nationalID: "11111111110",
      phone: "0555 000 00 01",
    },
    coverage: { earthquake: true, fire: true, flood: false },
    premium: {
      totalAmount: 1200,
      paymentSchedule: [
        { _id: "p1-1", paymentNumber: 1, amount: 400, dueDate: "2024-01-15", status: "Ödendi" },
        { _id: "p1-2", paymentNumber: 2, amount: 400, dueDate: "2024-05-15", status: "Ödendi" },
        { _id: "p1-3", paymentNumber: 3, amount: 400, dueDate: "2024-09-15", status: "Bekliyor" },
      ],
    },
  },
  {
    _id: "p2",
    policyNumber: "DASK-2024-0002",
    startDate: "2024-03-01",
    endDate: "2025-03-01",
    status: "Aktif",
    holder: {
      name: "Mehmet Deneme",
      nationalID: "22222222220",
      phone: "0555 000 00 02",
    },
    coverage: { earthquake: true, fire: false, flood: true },
    premium: {
      totalAmount: 900,
      paymentSchedule: [
        { _id: "p2-1", paymentNumber: 1, amount: 450, dueDate: "2024-03-01", status: "Ödendi" },
        { _id: "p2-2", paymentNumber: 2, amount: 450, dueDate: "2024-09-01", status: "Bekliyor" },
      ],
    },
  },
  {
    _id: "p3",
    policyNumber: "DASK-2023-0107",
    startDate: "2023-06-10",
    endDate: "2024-06-10",
    status: "Süresi Doldu",
    holder: {
      name: "Zeynep Test",
      nationalID: "33333333330",
      phone: "0555 000 00 03",
    },
    coverage: { earthquake: true, fire: true, flood: true },
    premium: {
      totalAmount: 1500,
      paymentSchedule: [
        { _id: "p3-1", paymentNumber: 1, amount: 1500, dueDate: "2023-06-10", status: "Ödendi" },
      ],
    },
  },
];
