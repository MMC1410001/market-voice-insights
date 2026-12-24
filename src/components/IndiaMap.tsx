
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, TrendingUp, AlertTriangle, Package, Users } from "lucide-react";

interface MapSignal {
  id: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  signalCount: number;
  criticalCount: number;
  themes: {
    packaging: number;
    distribution: number;
    competitor: number;
    pricing: number;
  };
  lastUpdated: string;
}

const IndiaMap = () => {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedSignal, setSelectedSignal] = useState<MapSignal | null>(null);

  // Sample signal data for major Indian cities
  const mapSignals: MapSignal[] = [
    {
      id: "1",
      city: "Mumbai",
      state: "Maharashtra",
      latitude: 19.0760,
      longitude: 72.8777,
      signalCount: 23,
      criticalCount: 5,
      themes: { packaging: 8, distribution: 6, competitor: 7, pricing: 2 },
      lastUpdated: "2 hours ago"
    },
    {
      id: "2",
      city: "Delhi",
      state: "Delhi",
      latitude: 28.6139,
      longitude: 77.2090,
      signalCount: 18,
      criticalCount: 3,
      themes: { packaging: 5, distribution: 4, competitor: 6, pricing: 3 },
      lastUpdated: "1 hour ago"
    },
    {
      id: "3",
      city: "Bangalore",
      state: "Karnataka",
      latitude: 12.9716,
      longitude: 77.5946,
      signalCount: 15,
      criticalCount: 2,
      themes: { packaging: 4, distribution: 3, competitor: 5, pricing: 3 },
      lastUpdated: "3 hours ago"
    },
    {
      id: "4",
      city: "Chennai",
      state: "Tamil Nadu",
      latitude: 13.0827,
      longitude: 80.2707,
      signalCount: 12,
      criticalCount: 1,
      themes: { packaging: 3, distribution: 2, competitor: 4, pricing: 3 },
      lastUpdated: "4 hours ago"
    },
    {
      id: "5",
      city: "Kolkata",
      state: "West Bengal",
      latitude: 22.5726,
      longitude: 88.3639,
      signalCount: 10,
      criticalCount: 2,
      themes: { packaging: 2, distribution: 4, competitor: 3, pricing: 1 },
      lastUpdated: "5 hours ago"
    },
    {
      id: "6",
      city: "Hyderabad",
      state: "Telangana",
      latitude: 17.3850,
      longitude: 78.4867,
      signalCount: 14,
      criticalCount: 1,
      themes: { packaging: 3, distribution: 3, competitor: 5, pricing: 3 },
      lastUpdated: "2 hours ago"
    },
    {
      id: "7",
      city: "Pune",
      state: "Maharashtra",
      latitude: 18.5204,
      longitude: 73.8567,
      signalCount: 9,
      criticalCount: 0,
      themes: { packaging: 2, distribution: 2, competitor: 3, pricing: 2 },
      lastUpdated: "6 hours ago"
    },
    {
      id: "8",
      city: "Ahmedabad",
      state: "Gujarat",
      latitude: 23.0225,
      longitude: 72.5714,
      signalCount: 11,
      criticalCount: 1,
      themes: { packaging: 3, distribution: 3, competitor: 3, pricing: 2 },
      lastUpdated: "3 hours ago"
    }
  ];

  const getSignalIntensity = (count: number) => {
    if (count >= 20) return 'high';
    if (count >= 10) return 'medium';
    return 'low';
  };

  const getSignalColor = (intensity: string) => {
    switch (intensity) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const filteredSignals = selectedRegion === "all" 
    ? mapSignals 
    : mapSignals.filter(signal => signal.state.toLowerCase().includes(selectedRegion.toLowerCase()));

  const totalSignals = filteredSignals.reduce((sum, signal) => sum + signal.signalCount, 0);
  const totalCritical = filteredSignals.reduce((sum, signal) => sum + signal.criticalCount, 0);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="maharashtra">Maharashtra</SelectItem>
              <SelectItem value="delhi">Delhi</SelectItem>
              <SelectItem value="karnataka">Karnataka</SelectItem>
              <SelectItem value="tamil nadu">Tamil Nadu</SelectItem>
              <SelectItem value="west bengal">West Bengal</SelectItem>
              <SelectItem value="telangana">Telangana</SelectItem>
              <SelectItem value="gujarat">Gujarat</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>High (20+)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>Medium (10-19)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Low (1-9)</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Signals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSignals}</div>
            <p className="text-xs text-gray-600">Across {filteredSignals.length} cities</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Critical Signals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalCritical}</div>
            <p className="text-xs text-gray-600">Require immediate action</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Cities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredSignals.length}</div>
            <p className="text-xs text-gray-600">With recorded signals</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg per City</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredSignals.length > 0 ? Math.round(totalSignals / filteredSignals.length) : 0}
            </div>
            <p className="text-xs text-gray-600">Signals per city</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Visualization */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>India Signal Distribution Map</span>
            </CardTitle>
            <CardDescription>
              Market signals visualization across Indian cities
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Simplified India Map with Signal Markers */}
            <div className="relative bg-blue-50 rounded-lg p-8 h-96 overflow-hidden">
              {/* India outline (simplified) */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-80 bg-blue-100 rounded-3xl border-4 border-blue-200">
                  <div className="absolute top-8 right-8 w-8 h-12 bg-blue-100 rounded-full transform rotate-45"></div>
                  <div className="absolute bottom-12 left-4 w-12 h-8 bg-blue-100 rounded-full"></div>
                  
                  {/* Signal markers positioned approximately */}
                  {filteredSignals.map((signal) => {
                    const intensity = getSignalIntensity(signal.signalCount);
                    const color = getSignalColor(intensity);
                    
                    // Approximate positions for major cities on our simplified map
                    const getPosition = (city: string) => {
                      switch (city) {
                        case 'Mumbai': return { top: '65%', left: '15%' };
                        case 'Delhi': return { top: '25%', left: '45%' };
                        case 'Bangalore': return { top: '75%', left: '45%' };
                        case 'Chennai': return { top: '80%', left: '65%' };
                        case 'Kolkata': return { top: '45%', left: '75%' };
                        case 'Hyderabad': return { top: '60%', left: '55%' };
                        case 'Pune': return { top: '70%', left: '25%' };
                        case 'Ahmedabad': return { top: '45%', left: '25%' };
                        default: return { top: '50%', left: '50%' };
                      }
                    };
                    
                    const position = getPosition(signal.city);
                    
                    return (
                      <div
                        key={signal.id}
                        className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
                        style={{ top: position.top, left: position.left }}
                        onClick={() => setSelectedSignal(signal)}
                      >
                        <div
                          className="w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center"
                          style={{ backgroundColor: color }}
                        >
                          <span className="text-white text-xs font-bold">
                            {signal.signalCount}
                          </span>
                        </div>
                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                          <div className="font-medium">{signal.city}</div>
                          <div className="text-gray-600">{signal.signalCount} signals</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Signal Details Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-blue-600" />
              <span>Signal Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedSignal ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{selectedSignal.city}</h3>
                  <p className="text-sm text-gray-600">{selectedSignal.state}</p>
                  <p className="text-xs text-gray-500">Updated {selectedSignal.lastUpdated}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium">Total Signals</p>
                    <p className="text-2xl font-bold">{selectedSignal.signalCount}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Critical</p>
                    <p className="text-2xl font-bold text-red-600">{selectedSignal.criticalCount}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Theme Breakdown:</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Packaging Issues</span>
                      <Badge variant="outline">{selectedSignal.themes.packaging}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Distribution</span>
                      <Badge variant="outline">{selectedSignal.themes.distribution}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Competitor Activity</span>
                      <Badge variant="outline">{selectedSignal.themes.competitor}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Pricing Concerns</span>
                      <Badge variant="outline">{selectedSignal.themes.pricing}</Badge>
                    </div>
                  </div>
                </div>
                
                {selectedSignal.criticalCount > 0 && (
                  <div className="pt-4 border-t">
                    <Button className="w-full" size="sm">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      View Critical Signals
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Click on a city marker to view signal details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* City List */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Signal Summary</CardTitle>
          <CardDescription>Overview of signals across all monitored cities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredSignals.map((signal) => (
              <div 
                key={signal.id} 
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => setSelectedSignal(signal)}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getSignalColor(getSignalIntensity(signal.signalCount)) }}
                  ></div>
                  <div>
                    <p className="font-medium">{signal.city}, {signal.state}</p>
                    <p className="text-sm text-gray-600">Updated {signal.lastUpdated}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold">{signal.signalCount}</p>
                    <p className="text-xs text-gray-600">signals</p>
                  </div>
                  {signal.criticalCount > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {signal.criticalCount} critical
                    </Badge>
                  )}
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IndiaMap;
