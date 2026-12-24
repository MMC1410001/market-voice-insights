
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, TrendingUp, Package, Eye } from "lucide-react";

const ProductSignalCards = () => {
  const productData = [
    {
      name: 'Acmecal D',
      topSignals: ['Packaging defects reported', 'Distribution delays in North', 'Doctor feedback on efficacy'],
      critical: 5,
      totalSignals: 23,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      name: 'Telmikind',
      topSignals: ['Competitor pricing pressure', 'Stock shortage complaints', 'Side effect concerns'],
      critical: 2,
      totalSignals: 18,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      name: 'Virelex',
      topSignals: ['New formulation feedback', 'Market penetration issues', 'Doctor prescription patterns'],
      critical: 7,
      totalSignals: 31,
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      name: 'Amlokind',
      topSignals: ['Quality control reports', 'Regional availability gaps', 'Patient compliance feedback'],
      critical: 1,
      totalSignals: 12,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
      {productData.map((product, index) => (
        <Card key={index} className={`${product.bgColor} ${product.borderColor} border-2 hover:shadow-lg transition-shadow`}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                {product.name}
              </CardTitle>
              <Badge variant={product.critical > 3 ? "destructive" : product.critical > 0 ? "secondary" : "outline"}>
                {product.critical} Critical
              </Badge>
            </div>
            <CardDescription className="text-sm text-gray-600">
              {product.totalSignals} total signals
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Top 3 Signals
              </h4>
              <ul className="space-y-1">
                {product.topSignals.map((signal, signalIndex) => (
                  <li key={signalIndex} className="text-xs text-gray-600 flex items-start gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex items-center justify-between pt-2">
              {product.critical > 0 && (
                <div className="flex items-center gap-1 text-red-600">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-xs font-medium">Needs Attention</span>
                </div>
              )}
              {product.critical === 0 && (
                <div className="text-green-600 text-xs font-medium">
                  All Clear
                </div>
              )}
              
              <Button variant="outline" size="sm" className="text-xs">
                <Eye className="w-3 h-3 mr-1" />
                View More
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ProductSignalCards;
