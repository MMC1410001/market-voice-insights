import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Users, Package, MessageSquare } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import ProductSignalCards from "./ProductSignalCards";

const DashboardOverview = () => {
  const themeData = [
    { name: 'Packaging Issues', count: 12, action: 'Required' },
    { name: 'Distribution Delays', count: 8, action: 'In Progress' },
    { name: 'Competitor Activity', count: 15, action: 'Monitoring' },
    { name: 'Doctor Concerns', count: 6, action: 'Addressed' },
    { name: 'Pricing Feedback', count: 9, action: 'Required' },
  ];

  const productSignals = [
    { product: 'Aspirin 75mg', signals: 18, trend: 'up', critical: 3 },
    { product: 'Metformin 500mg', signals: 12, trend: 'down', critical: 1 },
    { product: 'Atorvastatin 20mg', signals: 22, trend: 'up', critical: 5 },
    { product: 'Amlodipine 5mg', signals: 8, trend: 'stable', critical: 0 },
  ];

  const stakeholderActions = [
    { stakeholder: 'Sales Team', pending: 7, completed: 12 },
    { stakeholder: 'Marketing', pending: 4, completed: 8 },
    { stakeholder: 'Packaging', pending: 5, completed: 3 },
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Signals</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">
              +12% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Themes</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              5 require immediate action
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Field Reports</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">
              This week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Actions Pending</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">16</div>
            <p className="text-xs text-muted-foreground">
              Across all teams
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Product Signal Cards */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Signal Overview</h3>
        <ProductSignalCards />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Signal Themes Distribution</CardTitle>
            <CardDescription>Current market signals by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={themeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stakeholder Actions Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Team Action Status</CardTitle>
            <CardDescription>Pending vs completed actions by team</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stakeholderActions}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="pending"
                  label={({ stakeholder, pending }) => `${stakeholder}: ${pending}`}
                >
                  {stakeholderActions.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Product Signals Table */}
      <Card>
        <CardHeader>
          <CardTitle>Product Signal Summary</CardTitle>
          <CardDescription>Current market signals by product with trend analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {productSignals.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-medium">{product.product}</p>
                    <p className="text-sm text-gray-600">{product.signals} total signals</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant={product.critical > 0 ? "destructive" : "secondary"}>
                    {product.critical} Critical
                  </Badge>
                  <div className="flex items-center space-x-1">
                    {product.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
                    {product.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
                    {product.trend === 'stable' && <CheckCircle className="w-4 h-4 text-blue-600" />}
                    <span className="text-sm capitalize">{product.trend}</span>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;
