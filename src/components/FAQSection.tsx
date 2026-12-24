
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, TrendingUp, Download, Calendar } from "lucide-react";
import { useState } from "react";

const FAQSection = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("weekly");

  const faqData = [
    {
      id: 1,
      question: "How to handle elderly patients having difficulty with blister packaging?",
      frequency: 12,
      category: "Packaging",
      lastAsked: "2 days ago",
      sources: ["Dr. Kumar - Delhi", "Dr. Sharma - Mumbai", "Dr. Patel - Bangalore"],
      answer: "Several doctors have reported that elderly patients struggle with current blister pack designs. Recommendations include: 1) Consider push-through packaging for easier access, 2) Increase font size on packaging labels, 3) Provide patient education materials on proper opening techniques, 4) Evaluate alternative packaging formats used by competitors.",
      actionTaken: true,
      relatedTheme: "Packaging Issues"
    },
    {
      id: 2,
      question: "What alternatives exist when primary product is out of stock?",
      frequency: 8,
      category: "Distribution",
      lastAsked: "1 day ago",
      sources: ["Dr. Singh - Pune", "Dr. Agarwal - Chennai", "Dr. Gupta - Hyderabad"],
      answer: "Stockout situations require immediate communication with the supply chain team and clear guidance to healthcare providers. Recommended actions: 1) Maintain updated list of authorized alternatives, 2) Ensure doctors have contact information for urgent supply requests, 3) Implement early warning system for potential stockouts, 4) Provide clinical equiacmeai data for alternative products.",
      actionTaken: false,
      relatedTheme: "Distribution Delays"
    },
    {
      id: 3,
      question: "How to address patient concerns about generic vs branded medications?",
      frequency: 15,
      category: "Clinical",
      lastAsked: "3 hours ago",
      sources: ["Dr. Reddy - Kolkata", "Dr. Jain - Jaipur", "Dr. Mehta - Ahmedabad"],
      answer: "Patient education is crucial for addressing generic vs branded medication concerns. Key talking points: 1) Explain bioequiacmeai standards and regulatory approval process, 2) Provide comparative efficacy data when available, 3) Address cost-benefit considerations, 4) Share patient testimonials and clinical outcomes data, 5) Offer samples for patient trial when appropriate.",
      actionTaken: true,
      relatedTheme: "Pricing Concerns"
    },
    {
      id: 4,
      question: "Best practices for managing competitor comparisons during doctor visits?",
      frequency: 11,
      category: "Competition",
      lastAsked: "5 hours ago",
      sources: ["Dr. Shah - Surat", "Dr. Kapoor - Lucknow", "Dr. Rao - Visakhapatnam"],
      answer: "Competitive discussions should focus on clinical differentiation and patient outcomes. Recommended approach: 1) Prepare head-to-head clinical comparison charts, 2) Focus on unique therapeutic benefits and safety profile, 3) Share real-world evidence and patient case studies, 4) Maintain professional tone without disparaging competitors, 5) Document competitive intelligence for marketing team.",
      actionTaken: false,
      relatedTheme: "Competitor Activity"
    }
  ];

  const categoryStats = [
    { category: "Packaging", count: 12, trend: "up" },
    { category: "Distribution", count: 8, trend: "stable" },
    { category: "Clinical", count: 15, trend: "up" },
    { category: "Competition", count: 11, trend: "down" },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">FAQ Insights</h2>
          <p className="text-gray-600">Frequently asked questions from field conversations</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Category Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {categoryStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.category}</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.count}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                {stat.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1 text-green-600" />}
                {stat.trend === 'up' ? 'Increasing' : stat.trend === 'down' ? 'Decreasing' : 'Stable'}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ List */}
      <Card>
        <CardHeader>
          <CardTitle>Top Frequently Asked Questions</CardTitle>
          <CardDescription>Based on voice recordings and field reports</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="space-y-4">
            {faqData.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id.toString()} className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center justify-between w-full mr-4">
                    <div className="flex items-center space-x-4">
                      <Badge variant="outline">{faq.frequency}x</Badge>
                      <span className="text-left font-medium">{faq.question}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">{faq.category}</Badge>
                      {faq.actionTaken && (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Action Taken
                        </Badge>
                      )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm text-gray-900 mb-2">Answer & Recommendations:</h4>
                      <p className="text-sm text-gray-700">{faq.answer}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-sm text-gray-900 mb-2">Recent Sources:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {faq.sources.map((source, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                              <span>{source}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-sm text-gray-900 mb-2">Details:</h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-3 h-3" />
                            <span>Last asked: {faq.lastAsked}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="w-3 h-3 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                            </span>
                            <span>Related to: {faq.relatedTheme}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2 pt-2 border-t">
                      <Button variant="outline" size="sm">
                        Add to Training Material
                      </Button>
                      <Button size="sm">
                        Update Answer
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Training Material Integration */}
      <Card>
        <CardHeader>
          <CardTitle>Training Material Integration</CardTitle>
          <CardDescription>Convert FAQ insights into training resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Pending Training Updates</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">Packaging Guidelines Update</span>
                  <Button variant="outline" size="sm">Review</Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">Competitive Response Scripts</span>
                  <Button variant="outline" size="sm">Review</Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">Generic vs Branded FAQ</span>
                  <Button variant="outline" size="sm">Review</Button>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Recent Training Materials</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <span className="text-sm">Elderly Patient Communication Guide</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">Published</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <span className="text-sm">Supply Chain Communication Protocol</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">Published</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FAQSection;
