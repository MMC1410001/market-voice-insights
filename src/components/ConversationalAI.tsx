
import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Mic, MicOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  category?: 'complaint' | 'product-query' | 'doctor-prep' | 'general';
}

const ConversationalAI = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hello! I'm your AI assistant. I can help you with:\n\n• Logging complaints and issues\n• Product and technical queries\n• Doctor conversation preparation\n• General field support\n\nHow can I assist you today?",
      timestamp: new Date(),
      category: 'general'
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Sample responses based on categories
  const generateResponse = (userMessage: string): { content: string; category: Message['category'] } => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('complaint') || message.includes('issue') || message.includes('problem')) {
      return {
        content: "I understand you want to log a complaint. Please provide the following details:\n\n• Product name\n• Nature of the issue\n• Doctor/Pharmacy location\n• Date of occurrence\n• Any supporting details\n\nThis will help our team address the issue promptly.",
        category: 'complaint'
      };
    }
    
    if (message.includes('product') || message.includes('dosage') || message.includes('indication') || message.includes('side effect')) {
      return {
        content: "For product queries, I can help with:\n\n• Dosage information\n• Indications and contraindications\n• Side effects and precautions\n• Drug interactions\n• Clinical data\n\nWhat specific product information do you need?",
        category: 'product-query'
      };
    }
    
    if (message.includes('doctor') || message.includes('presentation') || message.includes('meeting') || message.includes('talk')) {
      return {
        content: "Great! Let me help you prepare for doctor interactions:\n\n• **Key talking points**: Focus on clinical benefits and patient outcomes\n• **Common objections**: Be ready to address safety concerns and cost questions\n• **Supporting data**: Have recent studies and real-world evidence ready\n• **Follow-up**: Plan next steps and maintain relationship\n\nWhat type of doctor meeting are you preparing for?",
        category: 'doctor-prep'
      };
    }
    
    return {
      content: "I'm here to help with your field activities. You can ask me about:\n\n• Product information and technical details\n• How to handle specific doctor conversations\n• Logging complaints or issues\n• Best practices for field visits\n\nWhat would you like to know more about?",
      category: 'general'
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    // Simulate AI processing time
    setTimeout(() => {
      const response = generateResponse(inputMessage);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: response.content,
        timestamp: new Date(),
        category: response.category
      };

      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startVoiceInput = () => {
    setIsListening(true);
    // Simulate voice input
    setTimeout(() => {
      setInputMessage("I need help with product information for Metformin 500mg");
      setIsListening(false);
      toast({
        title: "Voice Input Received",
        description: "Your voice message has been transcribed.",
      });
    }, 2000);
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const getCategoryColor = (category?: Message['category']) => {
    switch (category) {
      case 'complaint': return 'bg-red-100 text-red-800';
      case 'product-query': return 'bg-blue-100 text-blue-800';
      case 'doctor-prep': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryLabel = (category?: Message['category']) => {
    switch (category) {
      case 'complaint': return 'Complaint';
      case 'product-query': return 'Product Query';
      case 'doctor-prep': return 'Doctor Prep';
      default: return 'General';
    }
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Chat Header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2">
            <Bot className="w-5 h-5 text-blue-600" />
            <span>AI Assistant</span>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Chat Messages */}
      <Card className="flex-1 flex flex-col">
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className="flex items-center space-x-2 mb-1">
                      {message.type === 'bot' ? (
                        <Bot className="w-4 h-4 text-blue-600" />
                      ) : (
                        <User className="w-4 h-4 text-gray-600" />
                      )}
                      <span className="text-xs text-gray-500">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                      {message.category && message.type === 'bot' && (
                        <Badge className={`text-xs ${getCategoryColor(message.category)}`}>
                          {getCategoryLabel(message.category)}
                        </Badge>
                      )}
                    </div>
                    <div
                      className={`p-3 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[80%]">
                    <div className="flex items-center space-x-2 mb-1">
                      <Bot className="w-4 h-4 text-blue-600" />
                      <span className="text-xs text-gray-500">Typing...</span>
                    </div>
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Chat Input */}
          <div className="border-t p-4">
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <Textarea
                  placeholder="Type your message or ask me anything..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="min-h-[60px] pr-12 resize-none"
                  disabled={isLoading}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-2"
                  onClick={startVoiceInput}
                  disabled={isLoading || isListening}
                >
                  {isListening ? (
                    <MicOff className="w-4 h-4 text-red-500" />
                  ) : (
                    <Mic className="w-4 h-4 text-gray-500" />
                  )}
                </Button>
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Press Enter to send, Shift+Enter for new line. Click mic for voice input.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConversationalAI;
