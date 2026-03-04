export interface StatisticResource {
  label: string;
  date: string;
  total: number;
}

export interface StatisticResponse {
  totalCustomer: number;
  totalProduct: number;
  totalOrder: number;
  totalWaybill: number;
  totalReview: number;
  totalActivePromotion: number;
  totalSupplier: number;
  totalBrand: number;
  statisticRegistration: StatisticResource[];
  statisticOrder: StatisticResource[];
  statisticReview: StatisticResource[];
  statisticWaybill: StatisticResource[];

  // Navy Thêm
  totalPayment: number;
  revenueByMonth: StatisticResource[];
  revenueByDaily: StatisticResource[];
  revenueByYear: StatisticResource[];
}
