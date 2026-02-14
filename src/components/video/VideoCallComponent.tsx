import React, { useEffect, useRef, useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Phone, 
  Share2, 
  Copy, 
  Users, 
  MessageSquare,
  MonitorUp,
  Volume2,
  VolumeX,
  Settings,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  MoreVertical,
  ScreenShare,
  ScreenShareOff,
  Check,
  AlertCircle
} from 'lucide-react';

interface VideoCallProps {
  participantName: string;
  onEndCall?: () => void;
  roomId?: string;
}

export const VideoCallComponent: React.FC<VideoCallProps> = ({
  participantName,
  onEndCall,
  roomId = 'abc-123-xyz',
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [activeTab, setActiveTab] = useState<'participants' | 'chat'>('participants');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(true);
  const [remoteSpeaking, setRemoteSpeaking] = useState(true);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    initializeVideoStreams();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const initializeVideoStreams = async () => {
    try {
      // Mock initialization
      console.log('Video streams initialized');
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hours, minutes, secs]
      .map((val) => String(val).padStart(2, '0'))
      .join(':');
  };

  const handleCopyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  // Mock participants
  const participants = [
    { id: '1', name: 'You', isSpeaking, isVideoOn: !isVideoOff, isMuted, isHost: true },
    { id: '2', name: participantName, isSpeaking: remoteSpeaking, isVideoOn: true, isMuted: false, isHost: false },
  ];

  // Mock chat messages
  const [messages, setMessages] = useState([
    { id: 1, sender: participantName, text: 'Great presentation!', time: '10:24 AM', isMe: false },
    { id: 2, sender: 'You', text: 'Thank you! Happy to answer questions', time: '10:26 AM', isMe: true },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      }]);
      setNewMessage('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 relative overflow-hidden">
      
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Video Grid Section */}
        <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'mr-96' : 'mr-0'}`}>
          <div className="h-full p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
              
              {/* Local Video - You */}
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl group">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid-16"></div>
                
                {!isVideoOff ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="relative w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full flex items-center justify-center border-4 border-white/20">
                      <span className="text-6xl text-white/80">👤</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3">
                        <VideoOff size={32} className="text-slate-400" />
                      </div>
                      <p className="text-slate-400 text-sm">Camera is off</p>
                    </div>
                  </div>
                )}

                {/* Participant Info Overlay */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="bg-black/60 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
                    <span className="text-white text-sm font-medium flex items-center gap-2">
                      You
                      {isSpeaking && (
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                          <span className="text-xs text-emerald-400">Speaking</span>
                        </span>
                      )}
                    </span>
                  </div>
                  {isMuted && (
                    <div className="bg-red-600/80 backdrop-blur p-1.5 rounded-lg border border-red-500/30">
                      <MicOff size={14} className="text-white" />
                    </div>
                  )}
                </div>

                {/* Video Status Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className="bg-black/60 backdrop-blur px-2 py-1 rounded-lg border border-white/10">
                    <span className="text-xs text-white">HD</span>
                  </div>
                </div>
              </div>

              {/* Remote Video - Participant */}
              <div className="relative bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-2xl overflow-hidden border-2 border-indigo-500/30 shadow-2xl group">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid-16"></div>
                
                {isScreenSharing ? (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-900">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-indigo-600/30 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-indigo-400/30">
                        <MonitorUp size={36} className="text-indigo-400" />
                      </div>
                      <p className="text-indigo-300 text-sm font-medium">{participantName} is sharing screen</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="relative w-32 h-32 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 rounded-full flex items-center justify-center border-4 border-indigo-400/30">
                      <span className="text-6xl text-white/80">👨‍💼</span>
                    </div>
                  </div>
                )}

                {/* Participant Info Overlay */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="bg-black/60 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
                    <span className="text-white text-sm font-medium flex items-center gap-2">
                      {participantName}
                      {remoteSpeaking && (
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                          <span className="text-xs text-emerald-400">Speaking</span>
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Screen Share Indicator */}
                {isScreenSharing && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-indigo-600/90 backdrop-blur px-3 py-1.5 rounded-lg border border-indigo-400/30 flex items-center gap-2">
                      <ScreenShare size={14} className="text-white" />
                      <span className="text-xs text-white">Sharing screen</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Participants & Chat */}
        <div className={`
          fixed right-0 top-0 bottom-0 w-96 bg-slate-900/95 backdrop-blur-xl border-l border-white/10
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="flex bg-slate-800 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('participants')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'participants'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  <Users size={16} className="inline mr-2" />
                  Participants ({participants.length})
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'chat'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  <MessageSquare size={16} className="inline mr-2" />
                  Chat
                </button>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 hover:bg-slate-800 rounded-lg transition"
            >
              <ChevronRight size={18} className="text-slate-400" />
            </button>
          </div>

          {/* Sidebar Content */}
          <div className="h-[calc(100%-65px)] overflow-y-auto custom-scrollbar">
            {activeTab === 'participants' ? (
              <div className="p-4 space-y-1">
                {participants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center justify-between p-3 hover:bg-slate-800/50 rounded-xl transition group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-white">
                            {participant.name.charAt(0)}
                          </span>
                        </div>
                        {participant.isSpeaking && (
                          <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900"></span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-white">
                            {participant.name}
                            {participant.isHost && (
                              <span className="ml-2 px-1.5 py-0.5 bg-indigo-500/20 text-indigo-300 rounded text-xs">
                                Host
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          {!participant.isVideoOn && (
                            <span className="text-xs text-slate-400">Video off</span>
                          )}
                          {participant.isMuted && (
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                              <MicOff size={10} /> Muted
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button className="p-1.5 hover:bg-slate-700 rounded-lg opacity-0 group-hover:opacity-100 transition">
                      <MoreVertical size={14} className="text-slate-400" />
                    </button>
                  </div>
                ))}
                
                {/* Invite Button */}
                <button className="w-full mt-4 px-4 py-3 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 rounded-xl flex items-center justify-center gap-2 transition group">
                  <UserPlus size={16} className="text-indigo-400 group-hover:text-indigo-300" />
                  <span className="text-sm font-medium text-indigo-400 group-hover:text-indigo-300">
                    Invite People
                  </span>
                </button>
              </div>
            ) : (
              <div className="p-4 h-full flex flex-col">
                {/* Chat Messages */}
                <div className="flex-1 space-y-4 mb-4 overflow-y-auto">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`
                        max-w-[80%] p-3 rounded-2xl
                        ${message.isMe 
                          ? 'bg-indigo-600 text-white rounded-br-none' 
                          : 'bg-slate-800 text-slate-200 rounded-bl-none'
                        }
                      `}>
                        {!message.isMe && (
                          <p className="text-xs font-medium text-indigo-400 mb-1">{message.sender}</p>
                        )}
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.isMe ? 'text-indigo-200' : 'text-slate-400'}`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="flex items-center gap-2 p-2 bg-slate-800 rounded-xl border border-slate-700">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                  <button 
                    onClick={sendMessage}
                    className="p-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition"
                  >
                    <MessageSquare size={16} className="text-white" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Toggle Sidebar Button (when closed) */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="fixed right-4 top-1/2 transform -translate-y-1/2 p-3 bg-slate-800 hover:bg-slate-700 rounded-full border border-white/10 shadow-xl transition group"
          >
            <ChevronLeft size={20} className="text-slate-400 group-hover:text-white" />
          </button>
        )}
      </div>

      {/* Bottom Controls - Floating Bar */}
      <div className="relative px-6 py-4 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent">
        <div className="flex items-center justify-between">
          
          {/* Call Duration */}
          <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/50 backdrop-blur rounded-xl border border-white/10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-white font-mono text-sm">{formatDuration(callDuration)}</span>
          </div>

          {/* Center Controls */}
          <div className="flex items-center gap-3 p-2 bg-slate-800/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
            {/* Mute/Unmute */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`
                relative p-4 rounded-xl transition-all duration-300 group
                ${isMuted 
                  ? 'bg-red-600/20 hover:bg-red-600/30 border border-red-500/30' 
                  : 'bg-slate-700/50 hover:bg-slate-700 border border-white/10'
                }
              `}
            >
              {isMuted ? (
                <MicOff size={20} className="text-red-500" />
              ) : (
                <Mic size={20} className="text-white group-hover:scale-110 transition" />
              )}
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-slate-900 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {isMuted ? 'Unmute' : 'Mute'}
              </span>
            </button>

            {/* Video Toggle */}
            <button
              onClick={() => setIsVideoOff(!isVideoOff)}
              className={`
                relative p-4 rounded-xl transition-all duration-300 group
                ${isVideoOff 
                  ? 'bg-red-600/20 hover:bg-red-600/30 border border-red-500/30' 
                  : 'bg-slate-700/50 hover:bg-slate-700 border border-white/10'
                }
              `}
            >
              {isVideoOff ? (
                <VideoOff size={20} className="text-red-500" />
              ) : (
                <Video size={20} className="text-white group-hover:scale-110 transition" />
              )}
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-slate-900 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {isVideoOff ? 'Start Video' : 'Stop Video'}
              </span>
            </button>

            {/* Screen Share */}
            <button
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`
                relative p-4 rounded-xl transition-all duration-300 group
                ${isScreenSharing 
                  ? 'bg-indigo-600 hover:bg-indigo-700 border border-indigo-400' 
                  : 'bg-slate-700/50 hover:bg-slate-700 border border-white/10'
                }
              `}
            >
              <MonitorUp size={20} className={isScreenSharing ? 'text-white' : 'text-white group-hover:scale-110 transition'} />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-slate-900 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {isScreenSharing ? 'Stop Sharing' : 'Share Screen'}
              </span>
              {isScreenSharing && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-800"></span>
              )}
            </button>

            {/* Audio Toggle */}
            <button
              onClick={() => setIsAudioEnabled(!isAudioEnabled)}
              className="relative p-4 bg-slate-700/50 hover:bg-slate-700 border border-white/10 rounded-xl transition-all duration-300 group"
            >
              {isAudioEnabled ? (
                <Volume2 size={20} className="text-white group-hover:scale-110 transition" />
              ) : (
                <VolumeX size={20} className="text-white group-hover:scale-110 transition" />
              )}
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-slate-900 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {isAudioEnabled ? 'Mute Audio' : 'Unmute Audio'}
              </span>
            </button>

            {/* Settings */}
            <button className="relative p-4 bg-slate-700/50 hover:bg-slate-700 border border-white/10 rounded-xl transition-all duration-300 group">
              <Settings size={20} className="text-white group-hover:rotate-90 transition" />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-slate-900 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                Settings
              </span>
            </button>

            {/* End Call */}
            <button
              onClick={onEndCall}
              className="relative p-4 bg-red-600 hover:bg-red-700 rounded-xl transition-all duration-300 group ml-2"
            >
              <Phone size={20} className="text-white rotate-135 group-hover:scale-110 transition" />
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-slate-900 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                End Call
              </span>
            </button>
          </div>

          {/* Right Side - Room ID & Full Screen */}
          <div className="flex items-center gap-3">
            {/* Room ID */}
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur rounded-xl border border-white/10">
              <span className="text-xs text-slate-400">Room ID:</span>
              <code className="text-xs font-mono text-indigo-400">{roomId}</code>
              <button
                onClick={handleCopyRoomId}
                className="p-1 hover:bg-slate-700 rounded-lg transition"
              >
                {copied ? (
                  <Check size={14} className="text-emerald-500" />
                ) : (
                  <Copy size={14} className="text-slate-400 hover:text-white" />
                )}
              </button>
            </div>

            {/* Full Screen Toggle */}
            <button
              onClick={toggleFullScreen}
              className="p-3 bg-slate-800/50 backdrop-blur hover:bg-slate-700 rounded-xl border border-white/10 transition group"
            >
              {isFullScreen ? (
                <Minimize2 size={18} className="text-slate-400 group-hover:text-white" />
              ) : (
                <Maximize2 size={18} className="text-slate-400 group-hover:text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.3);
        }
        .bg-grid-white {
          background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='16' height='16' fill='none'/%3E%3Cpath d='M0 0H16V16H0V0Z' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E");
        }
        .bg-grid-16 {
          background-size: 16px 16px;
        }
        .rotate-135 {
          transform: rotate(135deg);
        }
      `}</style>
    </div>
  );
};