
import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mic, MicOff, Play, Square, Send, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VoiceRecorderProps {
  onSubmit: (transcript: string) => void;
}

const VoiceRecorder = ({ onSubmit }: VoiceRecorderProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();
  const intervalRef = useRef<NodeJS.Timeout>();

  const products = [
    "Aspirin 75mg",
    "Metformin 500mg", 
    "Atorvastatin 20mg",
    "Amlodipine 5mg",
    "Omeprazole 20mg"
  ];

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    intervalRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    // Simulate transcription
    setTimeout(() => {
      setTranscript("Dr. Kumar expressed concerns about the new packaging design. He mentioned that elderly patients are finding it difficult to open the blister packs. Additionally, he noted that the competitor's product has better patient compliance due to easier packaging. The distribution has been smooth this month, but he suggested we consider patient-friendly packaging options for better market acceptance.");
    }, 1500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (!selectedProduct) {
      toast({
        title: "Product Required",
        description: "Please select a product before submitting your insights.",
        variant: "destructive",
      });
      return;
    }
    
    if (!transcript.trim()) {
      toast({
        title: "No Content",
        description: "Please record or enter your market insights.",
        variant: "destructive",
      });
      return;
    }

    onSubmit(transcript);
    setTranscript("");
    setSelectedProduct("");
    setRecordingTime(0);
  };

  return (
    <div className="space-y-6">
      {/* Product Selection */}
      <div className="space-y-2">
        <Label htmlFor="product">Select Product</Label>
        <Select value={selectedProduct} onValueChange={setSelectedProduct}>
          <SelectTrigger>
            <SelectValue placeholder="Choose the product discussed" />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product} value={product}>
                {product}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Voice Recording Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-4">
              <Button
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-16 h-16 rounded-full ${
                  isRecording 
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-6 h-6" />
                ) : (
                  <Mic className="w-6 h-6" />
                )}
              </Button>
              
              {recordingTime > 0 && (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPlaying(!isPlaying)}
                    disabled={isRecording}
                  >
                    {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <span className="text-sm font-mono text-gray-600">
                    {formatTime(recordingTime)}
                  </span>
                </div>
              )}
            </div>
            
            <p className="text-sm text-gray-600 text-center">
              {isRecording 
                ? "Recording... Click to stop" 
                : "Click the microphone to start recording your insights"
              }
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Transcript Section */}
      <div className="space-y-2">
        <Label htmlFor="transcript">Voice Transcript / Manual Input</Label>
        <Textarea
          id="transcript"
          placeholder="Your voice will be automatically transcribed here, or you can type your insights manually..."
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          className="min-h-32"
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end space-x-2">
        <Button variant="outline" onClick={() => setTranscript("")}>
          Clear
        </Button>
        <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
          <Send className="w-4 h-4 mr-2" />
          Submit Insights
        </Button>
      </div>
    </div>
  );
};

export default VoiceRecorder;
