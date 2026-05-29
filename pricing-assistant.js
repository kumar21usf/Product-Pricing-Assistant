let productname = " Banana ";
let costPerUnit = 12.50;
let baseprice = 19.99;
let discountRate = 0.15;
let salesTaxRate = 0.07;
let fixedMonthlyCost = 100;

let discountedPrice = baseprice * (1 - discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCost / profitPerUnit);
let isProfitable = profitPerUnit > 0;

