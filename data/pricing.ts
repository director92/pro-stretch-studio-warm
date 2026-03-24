export interface Pass {
  name: string;
  classes: number;
  price: number;
  deal?: boolean;
}

export interface ClassPricing {
  category: string;
  label: string;
  passes: Pass[];
}

export const classPricing: ClassPricing[] = [
  {
    category: 'mat-pilates',
    label: 'Mat Pilates',
    passes: [
      { name: 'First Time User Intro Offer', classes: 1, price: 17, deal: true },
      { name: 'Drop In',                     classes: 1, price: 22 },
      { name: '5 Class Pack',                classes: 5, price: 100 },
      { name: '10 Class Pack',               classes: 10, price: 180 },
    ],
  },
  {
    category: 'pro-stretch',
    label: 'Pro Stretch Classes',
    passes: [
      { name: 'First Time User Intro Offer', classes: 1, price: 25, deal: true },
      { name: 'Drop In',                     classes: 1, price: 32 },
      { name: '5 Class Pack',                classes: 5, price: 150 },
      { name: '10 Class Pack',               classes: 10, price: 250 },
    ],
  },
  {
    category: 'dance-academy',
    label: 'Dance Academy N',
    passes: [
      { name: 'First Time User Intro Offer', classes: 1, price: 25, deal: true },
      { name: 'Drop In',                     classes: 1, price: 30 },
      { name: '5 Class Pack',                classes: 5, price: 135 },
      { name: '10 Class Pack',               classes: 10, price: 250 },
    ],
  },
];
