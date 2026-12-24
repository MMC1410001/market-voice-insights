
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, TrendingUp, Users, Package, MessageCircle, ExternalLink } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ThemeAnalytics = () => {
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [selectedTheme, setSelectedTheme] = useState("packaging");

  const themes = [
    {
      id: "packaging",
      name: "Packaging Issues",
      occurrences: 12,
      threshold: 5,
      status: "action_required",
      stakeholder: "Packaging Team",
      trend: "increasing",
      lastUpdated: "2 hours ago",
      description: "Multiple reports of difficult-to-open blister packs affecting elderly patients",
      insights: [
        "Elderly patients (65+) reporting difficulty opening current packaging",
        "Competitor's packaging rated higher for ease of use",
        "Suggestions for push-through vs tear-off design",
        "Request for larger text on packaging labels"
      ]
    },
    {
      id: "distribution",
      name: "Distribution Delays",
      occurrences: 8,
      threshold: 5,
      status: "in_progress",
      stakeholder: "Sales Team",
      trend: "stable",
      lastUpdated: "1 day ago",
      description: "Supply chain disruptions affecting product availability",
      insights: [
        "3-day delays in tier-2 cities due to logistics issues",
        "Chemists reporting stockouts during peak demand",
        "Alternative supplier evaluation in progress",
        "Need for buffer stock recommendations"
      ]
    },
    {
      id: "competitor",
      name: "Competitor Activity",
      occurrences: 15,
      threshold: 5,
      status: "monitoring",
      stakeholder: "Marketing Team",
      trend: "increasing",
      lastUpdated: "4 hours ago",
      description: "Increased competitive pressure in key markets",
      insights: [
        "New competitor product launched with aggressive pricing",
        "Doctors receiving higher incentives from competitors",
        "Marketing campaigns focusing on similar patient segments",
        "Need for differentiation strategy"
      ]
    },
    {
      id: "pricing",
      name: "Pricing Concerns",
      occurrences: 4,
      threshold: 5,
      status: "monitoring",
      stakeholder: "Sales Team",
      trend: "stable",
      lastUpdated: "1 day ago",
      description: "Patient affordability concerns raised by healthcare providers",
      insights: [
        "Doctors mentioning patient compliance issues due to cost",
        "Generic alternatives being preferred",
        "Insurance coverage gaps identified",
        "Suggestions for patient assistance programs"
      ]
    }
  ];

  const trendData = [
    { week: 'W1', packaging: 2, distribution: 3, competitor: 8, pricing: 1 },
    { week: 'W2', packaging: 4, distribution: 5, competitor: 12, pricing: 2 },
    { week: 'W3', packaging: 7, distribution: 6, competitor: 13, pricing: 3 },
    { week: 'W4', packaging: 12, distribution: 8, competitor: 15, pricing: 4 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'action_required': return 'destructive';
      case 'in_progress': return 'default';
      case 'monitoring': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'action_required': return 'Action Required';
      case 'in_progress': return 'In Progress';
      case 'monitoring': return 'Monitoring';
      default: return 'Unknown';
    }
  };

  const selectedThemeData = themes.find(t => t.id === selectedTheme);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex space-x-4">
        <Select value={selectedProduct} onValueChange={setSelectedProduct}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select Product" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Products</SelectItem>
            <SelectItem value="aspirin">Aspirin 75mg</SelectItem>
            <SelectItem value="metformin">Metformin 500mg</SelectItem>
            <SelectItem value="atorvastatin">Atorvastatin 20mg</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs value={selectedTheme} onValueChange={setSelectedTheme} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="packaging">Packaging</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="competitor">Competitor</TabsTrigger>
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
        </TabsList>

        {/* Theme Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {themes.map((theme) => (
            <Card key={theme.id} className={`cursor-pointer transition-all hover:shadow-md ${selectedTheme === theme.id ? 'ring-2 ring-blue-500' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">{theme.name}</CardTitle>
                  {theme.trend === 'increasing' && <TrendingUp className="w-4 h-4 text-red-500" />}
                </div>
                <CardDescription className="text-xs">{theme.lastUpdated}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{theme.occurrences}</span>
                    <Badge variant={getStatusColor(theme.status)} className="text-xs">
                      {getStatusText(theme.status)}
                    </Badge>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${theme.occurrences >= theme.threshold ? 'bg-red-500' : 'bg-blue-500'}`}
                      style={{ width: `${Math.min((theme.occurrences / theme.threshold) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600">
                    {theme.occurrences}/{theme.threshold} threshold
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Theme Trend Analysis</CardTitle>
            <CardDescription>Weekly progression of market signals by theme</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="packaging" stroke="#EF4444" strokeWidth={2} name="Packaging" />
                <Line type="monotone" dataKey="distribution" stroke="#3B82F6" strokeWidth={2} name="Distribution" />
                <Line type="monotone" dataKey="competitor" stroke="#10B981" strokeWidth={2} name="Competitor" />
                <Line type="monotone" dataKey="pricing" stroke="#F59E0B" strokeWidth={2} name="Pricing" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Detailed Theme Analysis */}
        {selectedThemeData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Theme Details */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Package className="w-5 h-5" />
                      <span>{selectedThemeData.name} Analysis</span>
                    </CardTitle>
                    <Badge variant={getStatusColor(selectedThemeData.status)}>
                      {getStatusText(selectedThemeData.status)}
                    </Badge>
                  </div>
                  <CardDescription>{selectedThemeData.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Key Insights:</h4>
                      <ul className="space-y-1">
                        {selectedThemeData.insights.map((insight, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                            <span>{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Action Required</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium">Assigned to:</p>
                  <p className="text-sm text-gray-600">{selectedThemeData.stakeholder}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium">Priority:</p>
                  <Badge variant={selectedThemeData.occurrences >= selectedThemeData.threshold ? "destructive" : "secondary"}>
                    {selectedThemeData.occurrences >= selectedThemeData.threshold ? "High" : "Medium"}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm font-medium">Occurrences:</p>
                  <p className="text-sm text-gray-600">
                    {selectedThemeData.occurrences} (Threshold: {selectedThemeData.threshold})
                  </p>
                </div>

                {selectedThemeData.occurrences >= selectedThemeData.threshold && (
                  <div className="space-y-2">
                    <Button className="w-full" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Create Teams Task
                    </Button>
                    <Button variant="outline" className="w-full" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Notify Stakeholder
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </Tabs>
    </div>
  );
};

export default ThemeAnalytics;
