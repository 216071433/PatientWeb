import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Calendar,
  Stethoscope,
  FileText,
  Settings
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  type?: 'text' | 'quick-reply';
}

interface QuickReply {
  text: string;
  action: string;
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const initialMessages: Message[] = [
    {
      id: '1',
      text: "Hello! I'm your CareAi assistant. I can guide you through using our healthcare platform, help you book appointments, explain AI diagnosis, and answer any questions. How can I help you today?",
      sender: 'assistant',
      timestamp: new Date(),
    }
  ];
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickReplies: QuickReply[] = [
    { text: "How to use the system?", action: "system_guide" },
    { text: "How to book appointment?", action: "book_appointment" },
    { text: "What is AI Diagnosis?", action: "ai_diagnosis" },
    { text: "View my appointments", action: "view_appointments" },
    { text: "Account & Profile", action: "account_profile" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = async (userMessage: string, action?: string) => {
    setIsTyping(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    let response = '';
    const lowerMessage = userMessage.toLowerCase();

    if (action) {
      switch (action) {
        case 'system_guide':
          response = `🎯 **Complete CareAi System Guide**

**📱 Getting Started**
1. **Sign Up/Login**: Create an account or sign in to access your dashboard
2. **Complete Profile**: Add your medical history for better AI recommendations
3. **Dashboard Overview**: View all your appointments and quick actions

**🔍 AI Diagnosis Process**
1. Click "AI Diagnosis" button on dashboard
2. Describe your symptoms in detail
3. Upload any medical documents (optional)
4. AI analyzes and recommends specialists
5. Confirm your appointment

**📅 Managing Appointments**
• **View**: All appointments listed on dashboard
• **Status Tracking**: Pending → Confirmed → Completed
• **Details**: Click "View Appointment" for full information
• **History**: Access past appointments and records

**👤 Account Management**
• **Profile**: Update personal and medical information
• **Security**: Manage login credentials
• **Preferences**: Set communication preferences

**🔔 System Features**
• Real-time appointment tracking
• AI-powered specialist matching
• Secure medical data storage
• Easy appointment management
• Comprehensive health insights

I'm here to help you with any aspect of the platform. What would you like to know more about?`;
          break;
        case 'book_appointment':
          response = `📋 **How to Book an Appointment**

**Step 1: Access AI Diagnosis**
• Go to your Dashboard
• Click the "AI Diagnosis" button
• This starts the booking process

**Step 2: Describe Your Condition**
• Write detailed symptoms
• Include duration and severity
• Mention any existing conditions3w2
• Upload medical documents (optional)

**Step 3: AI Analysis**
• Our AI analyzes your information
• Matches you with suitable specialists
• Provides preliminary health insights
• Recommends best treatment options

**Step 4 : Schedule Appointment**
• Choose available date and time
• Select appointment type (in-person/virtual)
• Confirm your contact information
• Review appointment details

**Step 5: Confirmation**
• Receive confirmation details
• Save appointment to calendar
• Prepare for your visit

**💡 Tips:**
• Be detailed about symptoms for better AI matching
• Upload recent medical records if available
• Book appointments well in advance
• Keep your profile updated

Would you like me to explain any specific step in detail?`;
          break;
        case 'ai_diagnosis':
          response = `🤖 **AI Diagnosis Explained**

**What is AI Diagnosis?**
Our AI system analyzes your health information to:
• Match you with the right specialist
• Provide preliminary health insights
• Save time in the booking process

**How It Works:**
1. **Input Analysis**: AI processes your symptoms and medical history
2. **Pattern Recognition**: Identifies potential conditions and specialists
3. **Recommendation Engine**: Suggests the most suitable doctors
4. **Risk Assessment**: Evaluates urgency and care requirements
5. **Specialist Matching**: Connects you with appropriate healthcare providers

**Benefits:**
✅ **Time Saving**: No need to research specialists manually
✅ **Accuracy**: AI considers multiple factors for better matching
✅ **Convenience**: Streamlined booking process
✅ **Personalized**: Recommendations based on your specific needs
✅ **Secure**: All data is encrypted and protected

**What Information to Provide:**
• Detailed symptom description
• Duration and severity
• Existing medical conditions
• Current medications
• Previous treatments
• Medical documents (optional)

**AI Capabilities:**
• Symptom analysis
• Specialist matching
• Appointment scheduling
• Health insights
• Risk assessment
• Treatment recommendations

The AI is designed to enhance, not replace, professional medical care. Always consult with healthcare providers for final diagnosis and treatment.`;
          break;
        case 'view_appointments':
          response = `📊 **Managing Your Appointments**

**Dashboard Overview:**
• All appointments displayed in chronological order
• Status indicators (Pending, Confirmed, Cancelled)
• Quick access to appointment details

**Viewing Appointments:**
1. **Access Dashboard**: Log in to your account
2. **Appointment List**: See all upcoming and past appointments
3. **Status Colors**: 
   - 🟡 Pending (awaiting confirmation)
   - 🔵 Confirmed (appointment scheduled)
   - 🔴 Cancelled (appointment cancelled)

**Appointment Details:**
• **Doctor Information**: Name, specialization, contact
• **Date & Time**: Appointment schedule
• **Notes**: Special instructions or requirements

**Actions Available:**
• **View Details**: Click "View Appointment" for full information
• **Status Tracking**: Monitor appointment progress


**Managing Appointments:**
• **Reschedule**: Contact your healthcare provider to change appointment time
• **Cancel**: Notify in advance if unable to attend
• **Prepare**: Review appointment requirements


**Medical Information:**
• **Health History**: Document past conditions and treatments
• **Current Medications**: List all prescribed medications
• **Allergies**: Note any drug or food allergies
• **Family History**: Relevant genetic or hereditary conditions
• **Lifestyle Factors**: Exercise, diet, smoking status

**Communication Preferences:**
• **Email Notifications**: Appointment reminders and updates

**Data Privacy:**
• **HIPAA Compliance**: All data is protected
• **Encryption**: Secure data transmission and storage
• **Access Control**: Limited to authorized personnel

Keep your profile updated for the best AI recommendations and care experience.`;
          break;
        default:
          response = "I'm here to help! Please let me know what you need assistance with.";
      }
    } else {
      // Handle natural language queries
      if (lowerMessage.includes('use') || lowerMessage.includes('system') || lowerMessage.includes('how')) {
        response = `🎯 **How to Use CareAi System**

**Getting Started:**
1. **Sign Up/Login**: Create account or sign in
2. **Complete Profile**: Add medical history for better AI recommendations
3. **Explore Dashboard**: See your appointments and quick actions

**Main Features:**

**🔍 AI Diagnosis & Booking:**
• Click "AI Diagnosis" on dashboard
• Describe symptoms in detail
• Upload medical documents (optional)
• AI recommends specialists

**📊 Managing Appointments:**
• View all appointments on dashboard
• Track status: Pending → Confirmed → Completed
• Click "View Appointment" for details
• Access appointment history

**👤 Account Management:**
• Update personal information
• Manage medical history
• Set notification preferences
• Control privacy settings

**💡 Pro Tips:**
• Be detailed about symptoms for better AI matching
• Keep profile updated for accurate recommendations
• Book appointments in advance
• Use the dashboard for quick access to all features

Need help with any specific feature?`;
      } else if (lowerMessage.includes('book') || lowerMessage.includes('appointment')) {
        response = "To book an appointment: 1) Click 'AI Diagnosis' on your dashboard, 2) Describe your symptoms, 3) AI will recommend specialists, 4) Choose your preferred doctor and time, 5) Confirm your appointment. Would you like me to walk you through any specific step?";
      } else if (lowerMessage.includes('ai') || lowerMessage.includes('diagnosis')) {
        response = "AI Diagnosis analyzes your symptoms and medical information to recommend the best specialist for your needs. It saves time by matching you with the right doctor and provides preliminary health insights. The AI considers your symptoms, medical history, and available specialists to make personalized recommendations.";
      } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
        response = "I'm here to help! You can ask me about: booking appointments, using AI diagnosis, managing your account, viewing appointments, or any other questions about the platform. What would you like to know?";
      } else if (lowerMessage.includes('dashboard') || lowerMessage.includes('home')) {
        response = "Your dashboard is your central hub where you can: view all appointments, access AI diagnosis, manage your profile, and see quick actions. It's designed to give you easy access to all platform features in one place.";
      } else if (lowerMessage.includes('profile') || lowerMessage.includes('account')) {
        response = "Manage your account by updating personal information, medical history, and preferences. A complete profile helps our AI provide better recommendations and ensures you get the most appropriate care.";
      } else {
        response = `I understand you're asking about "${userMessage}". Let me help you with that. 

Could you please provide more details about what you need assistance with? I can help with:
• Using the system
• Booking appointments
• AI diagnosis
• Managing your account
• Viewing appointments

What specific aspect would you like to know more about?`;
      }
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      text: response,
      sender: 'assistant',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setIsTyping(false);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    await generateResponse(inputValue);
  };

  const handleQuickReply = async (quickReply: QuickReply) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: quickReply.text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    await generateResponse(quickReply.text, quickReply.action);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Add a function to clear messages
  const handleClearMessages = () => {
    setMessages(initialMessages);
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-4 right-4 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg"
          size="icon"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </motion.div>

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-20 right-4 z-50 w-96 h-[500px]"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="h-full flex flex-col bg-background border shadow-xl">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5" />
                  <span className="font-semibold">CareAi Assistant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClearMessages}
                    className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                    title="Clear Messages"
                  >
                    {/* Replacing Broom icon with a default icon since Broom is not defined */}
                    <span className="sr-only">Clear Messages</span>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 6h18M8 6v12a2 2 0 002 2h0a2 2 0 002-2V6m-6 0V4a2 2 0 012-2h4a2 2 0 012 2v2"
                      />
                    </svg>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-muted rounded-lg p-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-foreground rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </ScrollArea>

              {/* Quick Replies */}
              {messages.length === 1 && (
                <div className="p-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">Quick actions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickReplies.map((reply, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickReply(reply)}
                        className="text-xs"
                      >
                        {reply.text}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    size="icon"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant; 