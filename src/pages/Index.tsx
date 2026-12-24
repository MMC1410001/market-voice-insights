import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mic, MicOff, TrendingUp, Users, Package, MessageSquare, Bot, Map } from "lucide-react";
import VoiceRecorder from "@/components/VoiceRecorder";
import DashboardOverview from "@/components/DashboardOverview";
import ThemeAnalytics from "@/components/ThemeAnalytics";
import FAQSection from "@/components/FAQSection";
import ConversationalAI from "@/components/ConversationalAI";
import IndiaMap from "@/components/IndiaMap";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();

  const handleVoiceSubmit = (transcript: string) => {
    toast({
      title: "Voice Recording Processed",
      description: "Your market insights have been recorded and are being analyzed.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Market Voice Insights</h1>
                <p className="text-sm text-gray-600">AI-Powered Field Intelligence Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Dr. Sharma</p>
                <p className="text-xs text-gray-600">Medical Representative</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-4/5">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="map" className="flex items-center space-x-2">
              <Map className="w-4 h-4" />
              <span>Map</span>
            </TabsTrigger>
            <TabsTrigger value="record" className="flex items-center space-x-2">
              <Mic className="w-4 h-4" />
              <span>Record</span>
            </TabsTrigger>
            <TabsTrigger value="ai-assistant" className="flex items-center space-x-2">
              <Bot className="w-4 h-4" />
              <span>AI Assistant</span>
            </TabsTrigger>
            <TabsTrigger value="themes" className="flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>Themes</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4" />
              <span>FAQ</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <DashboardOverview />
          </TabsContent>

          <TabsContent value="map" className="space-y-6">
            <IndiaMap />
          </TabsContent>

          <TabsContent value="record" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mic className="w-5 h-5 text-blue-600" />
                  <span>Voice Recording</span>
                </CardTitle>
                <CardDescription>
                  Record your market insights and observations after doctor visits or at day end
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VoiceRecorder onSubmit={handleVoiceSubmit} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-assistant" className="space-y-6">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot className="w-5 h-5 text-blue-600" />
                  <span>AI Assistant</span>
                </CardTitle>
                <CardDescription>
                  Get help with complaints, product queries, and doctor conversation preparation
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[calc(100%-120px)]">
                <ConversationalAI />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="themes" className="space-y-6">
            <ThemeAnalytics />
          </TabsContent>

          <TabsContent value="faq" className="space-y-6">
            <FAQSection />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
