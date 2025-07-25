import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CalculatorsSection() {
  const [capRateData, setCapRateData] = useState({
    propertyValue: '',
    annualIncome: '',
    annualExpenses: ''
  });

  const [roiData, setRoiData] = useState({
    purchasePrice: '',
    monthlyRent: '',
    monthlyExpenses: ''
  });

  const [capRateResults, setCapRateResults] = useState<{capRate: number, noi: number} | null>(null);
  const [roiResults, setRoiResults] = useState<{cashOnCash: number, annualCashFlow: number} | null>(null);

  const [capRateTimeframe, setCapRateTimeframe] = useState<'monthly' | 'annual'>('annual');

  const switchTimeframe = (newTimeframe: 'monthly' | 'annual') => {
    if (newTimeframe !== capRateTimeframe) {
      const currentIncome = parseFloat(capRateData.annualIncome) || 0;
      const currentExpenses = parseFloat(capRateData.annualExpenses) || 0;

      let newIncome: string;
      let newExpenses: string;

      if (newTimeframe === 'monthly' && capRateTimeframe === 'annual') {
        // Convert from annual to monthly
        newIncome = currentIncome > 0 ? (currentIncome / 12).toString() : '';
        newExpenses = currentExpenses > 0 ? (currentExpenses / 12).toString() : '';
      } else if (newTimeframe === 'annual' && capRateTimeframe === 'monthly') {
        // Convert from monthly to annual
        newIncome = currentIncome > 0 ? (currentIncome * 12).toString() : '';
        newExpenses = currentExpenses > 0 ? (currentExpenses * 12).toString() : '';
      } else {
        newIncome = capRateData.annualIncome;
        newExpenses = capRateData.annualExpenses;
      }

      setCapRateData({
        ...capRateData,
        annualIncome: newIncome,
        annualExpenses: newExpenses
      });
      
      setCapRateTimeframe(newTimeframe);
      setCapRateResults(null); // Clear results when switching
    }
  };

  const calculateCapRate = () => {
    const propertyValue = parseFloat(capRateData.propertyValue) || 0;
    const income = parseFloat(capRateData.annualIncome) || 0;
    const expenses = parseFloat(capRateData.annualExpenses) || 0;
    
    if (propertyValue > 0 && income > 0) {
      // Convert to annual if inputs are monthly
      const annualIncome = capRateTimeframe === 'monthly' ? income * 12 : income;
      const annualExpenses = capRateTimeframe === 'monthly' ? expenses * 12 : expenses;
      
      const annualNoi = annualIncome - annualExpenses; // Annual Net Operating Income
      const capRate = (annualNoi / propertyValue) * 100;
      
      // Display NOI based on current timeframe
      const displayNoi = capRateTimeframe === 'monthly' ? income - expenses : annualNoi;
      
      setCapRateResults({ capRate: capRate, noi: displayNoi });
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
          {/* Cap Rate Calculator */}
          <Card className="shadow-xl border-maroon-200">
            <CardHeader>
              <CardTitle className="font-playfair text-2xl font-semibold text-gray-900 text-center">
                Cap Rate Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Timeframe Switch */}
              <div className="flex justify-center mb-4">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => switchTimeframe('monthly')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      capRateTimeframe === 'monthly' 
                        ? 'bg-maroon-500 text-white' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTimeframe('annual')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      capRateTimeframe === 'annual' 
                        ? 'bg-maroon-500 text-white' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Annual
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="propertyValue" className="block text-sm font-medium text-gray-700 mb-2">
                  Property Purchase Price
                </Label>
                <Input
                  id="propertyValue"
                  type="number"
                  placeholder="500000"
                  value={capRateData.propertyValue}
                  onChange={(e) => setCapRateData({...capRateData, propertyValue: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="annualIncome" className="block text-sm font-medium text-gray-700 mb-2">
                  {capRateTimeframe === 'monthly' ? 'Monthly' : 'Annual'} Rental Income
                </Label>
                <Input
                  id="annualIncome"
                  type="number"
                  placeholder={capRateTimeframe === 'monthly' ? '5000' : '60000'}
                  value={capRateData.annualIncome}
                  onChange={(e) => setCapRateData({...capRateData, annualIncome: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="annualExpenses" className="block text-sm font-medium text-gray-700 mb-2">
                  {capRateTimeframe === 'monthly' ? 'Monthly' : 'Annual'} Operating Expenses
                </Label>
                <Input
                  id="annualExpenses"
                  type="number"
                  placeholder={capRateTimeframe === 'monthly' ? '1250' : '15000'}
                  value={capRateData.annualExpenses}
                  onChange={(e) => setCapRateData({...capRateData, annualExpenses: e.target.value})}
                  className="focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <Button 
                onClick={calculateCapRate}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-4 px-6 font-semibold transition-colors duration-200 border-2 border-maroon-500 hover:border-maroon-600 shadow-lg hover:shadow-xl"
              >
                Calculate Cap Rate
              </Button>
              
              {capRateResults && (
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-maroon-50 rounded-lg text-center">
                    <div className="text-3xl font-bold text-maroon-500 mb-2">
                      {capRateResults.capRate.toFixed(2)}%
                    </div>
                    <div className="text-sm text-gray-600">Cap Rate</div>
                  </div>
                  <div className="p-4 bg-maroon-50 rounded-lg text-center">
                    <div className="text-3xl font-bold text-maroon-500 mb-2">
                      ${capRateResults.noi.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">
                      {capRateTimeframe === 'monthly' ? 'Monthly' : 'Annual'} NOI
                    </div>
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
