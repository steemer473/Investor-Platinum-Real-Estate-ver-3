import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CalculatorsSection() {
  const [exchangeData, setExchangeData] = useState({
    currentValue: '',
    originalPrice: '',
    depreciation: ''
  });

  const [roiData, setRoiData] = useState({
    purchasePrice: '',
    monthlyRent: '',
    monthlyExpenses: ''
  });

  const [exchangeResults, setExchangeResults] = useState<{taxSavings: number} | null>(null);
  const [roiResults, setRoiResults] = useState<{cashOnCash: number, annualCashFlow: number} | null>(null);

  const calculateExchangeSavings = () => {
    const current = parseFloat(exchangeData.currentValue) || 0;
    const original = parseFloat(exchangeData.originalPrice) || 0;
    const deprec = parseFloat(exchangeData.depreciation) || 0;
    
    if (current > 0 && original > 0) {
      const capitalGain = current - original;
      const totalTaxableGain = capitalGain + deprec;
      // Simplified calculation - typically 15-20% capital gains + 25% depreciation recapture
      const estimatedTaxSavings = (capitalGain * 0.15) + (deprec * 0.25);
      setExchangeResults({ taxSavings: estimatedTaxSavings });
    }
  };

  const calculateROI = () => {
    const purchase = parseFloat(roiData.purchasePrice) || 0;
    const rent = parseFloat(roiData.monthlyRent) || 0;
    const expenses = parseFloat(roiData.monthlyExpenses) || 0;
    
    if (purchase > 0 && rent > 0) {
      const monthlyCashFlow = rent - expenses;
      const annualCashFlow = monthlyCashFlow * 12;
      const cashOnCash = (annualCashFlow / purchase) * 100;
      
      setRoiResults({ 
        cashOnCash: cashOnCash,
        annualCashFlow: annualCashFlow
      });
    }
  };

  return (
    <section id="calculators" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Investment Calculators
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Make informed investment decisions with our interactive calculators designed for real estate investors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 1031 Exchange Calculator */}
          <Card className="shadow-xl border-maroon-200">
            <CardHeader>
              <CardTitle className="font-playfair text-2xl font-semibold text-gray-900 text-center">
                1031 Exchange Tax Savings Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="currentValue" className="block text-sm font-medium text-gray-700 mb-2">
                  Current Property Value
                </Label>
                <Input
                  id="currentValue"
                  type="number"
                  placeholder="500000"
                  value={exchangeData.currentValue}
                  onChange={(e) => setExchangeData({...exchangeData, currentValue: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="originalPrice" className="block text-sm font-medium text-gray-700 mb-2">
                  Original Purchase Price
                </Label>
                <Input
                  id="originalPrice"
                  type="number"
                  placeholder="300000"
                  value={exchangeData.originalPrice}
                  onChange={(e) => setExchangeData({...exchangeData, originalPrice: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="depreciation" className="block text-sm font-medium text-gray-700 mb-2">
                  Depreciation Taken
                </Label>
                <Input
                  id="depreciation"
                  type="number"
                  placeholder="50000"
                  value={exchangeData.depreciation}
                  onChange={(e) => setExchangeData({...exchangeData, depreciation: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <Button 
                onClick={calculateExchangeSavings}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-4 px-6 font-semibold transition-colors duration-200 border-2 border-maroon-500 hover:border-maroon-600 shadow-lg hover:shadow-xl"
              >
                Calculate Tax Savings
              </Button>
              
              {exchangeResults && (
                <div className="mt-6 p-4 bg-maroon-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-maroon-500 mb-2">
                      ${exchangeResults.taxSavings.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Estimated Tax Savings</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ROI Calculator */}
          <Card className="shadow-xl border-maroon-200">
            <CardHeader>
              <CardTitle className="font-playfair text-2xl font-semibold text-gray-900 text-center">
                Investment ROI Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="purchasePrice" className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Price
                </Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  placeholder="400000"
                  value={roiData.purchasePrice}
                  onChange={(e) => setRoiData({...roiData, purchasePrice: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="monthlyRent" className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Rental Income
                </Label>
                <Input
                  id="monthlyRent"
                  type="number"
                  placeholder="3200"
                  value={roiData.monthlyRent}
                  onChange={(e) => setRoiData({...roiData, monthlyRent: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="monthlyExpenses" className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Expenses
                </Label>
                <Input
                  id="monthlyExpenses"
                  type="number"
                  placeholder="1800"
                  value={roiData.monthlyExpenses}
                  onChange={(e) => setRoiData({...roiData, monthlyExpenses: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <Button 
                onClick={calculateROI}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-4 px-6 font-semibold transition-colors duration-200 border-2 border-maroon-500 hover:border-maroon-600 shadow-lg hover:shadow-xl"
              >
                Calculate ROI
              </Button>
              
              {roiResults && (
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-maroon-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-maroon-500 mb-1">
                      {roiResults.cashOnCash.toFixed(1)}%
                    </div>
                    <div className="text-xs text-gray-600">Cash-on-Cash ROI</div>
                  </div>
                  <div className="p-4 bg-maroon-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-maroon-500 mb-1">
                      ${roiResults.annualCashFlow.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600">Annual Cash Flow</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
