import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  KnowledgeDocument,
  INITIAL_KNOWLEDGE_DOCUMENTS,
  PRESET_KNOWLEDGE_PACKS,
  PresetKnowledgePack
} from '../data/curriculumKnowledge';
import { retrieveRelevantChunks, formatRagContext, KnowledgeChunk } from '../utils/ragEngine';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: string[];
  matchedChunks?: KnowledgeChunk[];
  engine?: string;
}

interface AiKnowledgeContextType {
  documents: KnowledgeDocument[];
  addDocument: (doc: Omit<KnowledgeDocument, 'id' | 'uploadedAt' | 'fileSize'>) => KnowledgeDocument;
  addMultipleDocuments: (docs: Omit<KnowledgeDocument, 'id' | 'uploadedAt' | 'fileSize'>[]) => void;
  loadPresetPack: (pack: PresetKnowledgePack) => void;
  loadAllPresets: () => void;
  deleteDocument: (id: string) => void;
  clearAllDocuments: () => void;
  resetToDefaultDocuments: () => void;
  isIndexing: boolean;
  indexedCount: number;
  lastIndexedAt: string;
  triggerReindex: () => Promise<void>;
  teacherDirectives: string;
  updateTeacherDirectives: (directives: string) => void;

  // Chat
  chatMessages: ChatMessage[];
  sendMessage: (text: string, studentProfile?: any, attachedDoc?: KnowledgeDocument) => Promise<void>;
  clearChatHistory: () => void;
  isThinking: boolean;
}

const STORAGE_KEY_DOCS = 'kare_rag_docs_v2';
const STORAGE_KEY_DIRECTIVES = 'kare_rag_directives_v2';
const STORAGE_KEY_CHAT = 'kare_rag_chat_v2';

const AiKnowledgeContext = createContext<AiKnowledgeContextType | null>(null);

export function AiKnowledgeProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DOCS);
      return saved ? JSON.parse(saved) : INITIAL_KNOWLEDGE_DOCUMENTS;
    } catch {
      return INITIAL_KNOWLEDGE_DOCUMENTS;
    }
  });

  const [teacherDirectives, setTeacherDirectives] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DIRECTIVES);
      return (
        saved ||
        'Direct students to maintain >= 75% attendance to prevent detention. Advise Year 2 students on Data Structures & Algorithms, encourage Year 3 NPTEL certifications, and urge Year 4 students to focus on coding assessments for Zoho and product companies.'
      );
    } catch {
      return 'Direct students to maintain >= 75% attendance to prevent detention.';
    }
  });

  const [isIndexing, setIsIndexing] = useState<boolean>(false);
  const [indexedCount, setIndexedCount] = useState<number>(() => documents.length * 4);
  const [lastIndexedAt, setLastIndexedAt] = useState<string>('Just now');

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHAT);
      if (saved) return JSON.parse(saved);
    } catch {}

    return [
      {
        id: 'welcome-1',
        sender: 'ai',
        text: `Hello! 👋\n\nI am the **KARE Academic AI Chatbot** for Kalasalingam Academy of Research and Education.\n\nI answer academic queries directly using official university regulations, course curriculum, and teacher-uploaded documents—providing only the necessary information you need.\n\n*What course, exam schedule, regulation, or syllabus topic can I help you with today?*`,
        timestamp: 'Just now',
        citations: []
      }
    ];
  });

  const [isThinking, setIsThinking] = useState<boolean>(false);

  // Sync docs to localStorage & Backend Server
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DOCS, JSON.stringify(documents));
    } catch (e) {
      console.error(e);
    }

    // Sync to backend server
    fetch('/api/ai/documents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documents, directives: teacherDirectives })
    }).catch(() => {});
  }, [documents, teacherDirectives]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DIRECTIVES, teacherDirectives);
    } catch (e) {
      console.error(e);
    }
  }, [teacherDirectives]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CHAT, JSON.stringify(chatMessages));
    } catch (e) {
      console.error(e);
    }
  }, [chatMessages]);

  const addDocument = (doc: Omit<KnowledgeDocument, 'id' | 'uploadedAt' | 'fileSize'>): KnowledgeDocument => {
    const newDoc: KnowledgeDocument = {
      ...doc,
      id: `doc-${Date.now()}`,
      uploadedAt: new Date().toLocaleDateString('en-GB'),
      fileSize: `${Math.max(1, Math.round((doc.content || '').length / 1024))} KB`
    };
    setDocuments((prev) => [newDoc, ...prev]);
    // Immediate sync to server store
    fetch('/api/ai/documents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ document: newDoc })
    }).catch(() => {});
    triggerReindex();
    return newDoc;
  };

  const addMultipleDocuments = (docs: Omit<KnowledgeDocument, 'id' | 'uploadedAt' | 'fileSize'>[]) => {
    const formattedDocs: KnowledgeDocument[] = docs.map((doc, idx) => ({
      ...doc,
      id: `doc-${Date.now()}-${idx}`,
      uploadedAt: new Date().toLocaleDateString('en-GB'),
      fileSize: `${Math.max(1, Math.round((doc.content || '').length / 1024))} KB`
    }));
    setDocuments((prev) => [...formattedDocs, ...prev]);
    // Immediate sync to server store
    fetch('/api/ai/documents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documents: formattedDocs })
    }).catch(() => {});
    triggerReindex();
  };

  const loadPresetPack = (pack: PresetKnowledgePack) => {
    const exists = documents.some((d) => d.title === pack.title);
    if (exists) return;

    addDocument({
      title: pack.title,
      category: pack.category,
      targetYear: pack.targetYear,
      author: pack.author,
      tags: pack.tags,
      content: pack.content
    });
  };

  const loadAllPresets = () => {
    const existingTitles = new Set(documents.map((d) => d.title));
    const newPacks = PRESET_KNOWLEDGE_PACKS.filter((p) => !existingTitles.has(p.title)).map((p) => ({
      title: p.title,
      category: p.category,
      targetYear: p.targetYear,
      author: p.author,
      tags: p.tags,
      content: p.content
    }));

    if (newPacks.length > 0) {
      addMultipleDocuments(newPacks);
    }
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    fetch(`/api/ai/documents/${id}`, { method: 'DELETE' }).catch(() => {});
    triggerReindex();
  };

  const clearAllDocuments = () => {
    setDocuments([]);
    fetch('/api/ai/documents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documents: [] })
    }).catch(() => {});
    triggerReindex();
  };

  const resetToDefaultDocuments = () => {
    setDocuments(INITIAL_KNOWLEDGE_DOCUMENTS);
    triggerReindex();
  };

  const triggerReindex = async () => {
    setIsIndexing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIndexedCount(documents.length * 4);
    setLastIndexedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    setIsIndexing(false);
  };

  const updateTeacherDirectives = (directives: string) => {
    setTeacherDirectives(directives);
  };

  const sendMessage = async (userText: string, studentProfile?: any, attachedDoc?: KnowledgeDocument) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    // 1. RAG Step: Retrieve top relevant chunks from teacher uploaded documents
    const relevantChunks = retrieveRelevantChunks(userText, documents, 6);
    let retrievedContext = formatRagContext(relevantChunks);

    // If query is about timetable or classes, make sure any stored timetable document is included in full
    const isTimetableQuery =
      userText.toLowerCase().includes('timetable') ||
      userText.toLowerCase().includes('time table') ||
      userText.toLowerCase().includes('schedule') ||
      userText.toLowerCase().includes('class') ||
      userText.toLowerCase().includes('period') ||
      userText.toLowerCase().includes('slot') ||
      userText.toLowerCase().includes('monday') ||
      userText.toLowerCase().includes('tuesday') ||
      userText.toLowerCase().includes('wednesday') ||
      userText.toLowerCase().includes('thursday') ||
      userText.toLowerCase().includes('friday');

    if (isTimetableQuery) {
      const timetableDoc = documents.find(
        (d) =>
          d.category === 'Timetable & Class Schedule' ||
          d.title.toLowerCase().includes('timetable') ||
          (d.content && (d.content.toLowerCase().includes('09:00') || d.content.toLowerCase().includes('period 1')))
      );
      if (timetableDoc && (!attachedDoc || attachedDoc.id !== timetableDoc.id)) {
        retrievedContext = `[Official Timetable Schedule Matrix]:\n${timetableDoc.content}\n\n---\n\n${retrievedContext}`;
      }
    }

    if (attachedDoc) {
      retrievedContext = `[Attached Material - ${attachedDoc.title}]:\n${attachedDoc.content}\n\n---\n\n${retrievedContext}`;
    }

    try {
      // 2. Call server-side Gemini RAG endpoint
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userText,
          studentContext: {
            name: studentProfile?.name || 'ANTONY CHRIS BRIGHTSON J',
            registerNumber: studentProfile?.registerNumber || '99240040820',
            program: studentProfile?.program || 'B.Tech. Computer Science and Engineering',
            semester: studentProfile?.semester || 2,
            batch: studentProfile?.batch || '2024',
            section: studentProfile?.section || '24S10',
            cgpa: '8.55',
            attendance: '89.2%'
          },
          retrievedContext,
          teacherDirectives,
          attachedFile: attachedDoc ? { name: attachedDoc.title, content: attachedDoc.content } : undefined,
          history: chatMessages.slice(-6).map((m) => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'I have analyzed your curriculum details.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [],
        matchedChunks: relevantChunks,
        engine: data.engine
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    } catch {
      // Grounded AI Chatbot Fallback
      // STRICT RULE: ONLY TELL WHAT IS NECESSARY FOR ACADEMIC FACTS, BUT BE WARM & EMPATHETIC WHEN STUDENT IS CONVERSING!
      const qLower = userText.toLowerCase().trim();
      let fallbackText = '';

      // Conversational Empathy & Student Understanding Check
      const isGreeting =
        qLower === 'hi' ||
        qLower === 'hello' ||
        qLower === 'hey' ||
        qLower === 'namaste' ||
        qLower.startsWith('hi ') ||
        qLower.startsWith('hello ') ||
        qLower.startsWith('hey ') ||
        qLower === 'good morning' ||
        qLower === 'good evening' ||
        qLower === 'good afternoon';

      const isStressOrOverwhelmed =
        qLower.includes('stress') ||
        qLower.includes('anxious') ||
        qLower.includes('anxiety') ||
        qLower.includes('scared') ||
        qLower.includes('afraid') ||
        qLower.includes('overwhelm') ||
        qLower.includes('nervous') ||
        qLower.includes('panic') ||
        qLower.includes('tired') ||
        qLower.includes('exhausted') ||
        qLower.includes('depressed') ||
        qLower.includes('hard time') ||
        qLower.includes('crying') ||
        qLower.includes('struggling') ||
        qLower.includes('pressure') ||
        (qLower.includes('fail') && (qLower.includes('scared') || qLower.includes('fear') || qLower.includes('afraid') || qLower.includes('might') || qLower.includes('will i')));

      const isCasualTalk =
        qLower.includes('how are you') ||
        qLower.includes('who are you') ||
        qLower.includes('what are you') ||
        qLower.includes('can we talk') ||
        qLower.includes('tell me about yourself') ||
        qLower.includes('feeling lost') ||
        qLower.includes('lost') ||
        qLower.includes('need help') ||
        qLower.includes('help me') ||
        qLower.includes('can you help');

      const isJustTalking =
        qLower.includes('just talk') ||
        qLower.includes('want to talk') ||
        qLower.includes('listen to me') ||
        qLower.includes('talk to me') ||
        qLower.includes('just talking') ||
        qLower.includes('feeling down') ||
        qLower.includes('feeling sad') ||
        qLower.includes('lonely') ||
        qLower.includes('bad day') ||
        qLower.includes('rough day') ||
        qLower.includes('bored');

      const isGratitude =
        qLower === 'thanks' ||
        qLower === 'thank you' ||
        qLower.startsWith('thank you') ||
        qLower.startsWith('thanks ') ||
        qLower.includes('appreciate it');

      if (isStressOrOverwhelmed) {
        fallbackText =
          `Hey, I hear you, and it is completely normal to feel stressed. Engineering studies, continuous assessments, lab submissions, and maintaining 75% attendance at Kalasalingam can be demanding.\n\n` +
          `Take a slow, deep breath. You do not have to handle everything at once. What part of college is feeling heaviest right now? Is it an upcoming exam, a subject like DAA or Deep Learning, or attendance?\n\n` +
          `Tell me what you're facing, and I will help you break it down into manageable, easy steps.`;
      } else if (isJustTalking) {
        fallbackText = `I'm right here with you! Sometimes you just need someone to talk to, and that is completely okay. College life and hostel days at KARE can get intense, and taking a breather is important.\n\nTell me, how is your day going? What's on your mind or how are you feeling right now? I'm here to listen and help however I can.`;
      } else if (isGreeting) {
        fallbackText = `Hello! 👋 How are you doing today? I'm your KARE Academic AI Chatbot. How are your classes going, and how can I help you with your studies, courses, or college questions today?`;
      } else if (isGratitude) {
        fallbackText = `You're very welcome! I'm always here 24/7 whenever you have questions or need someone to talk to or sort through academic doubts. Keep your head up, you've got this!`;
      } else if (isCasualTalk && !qLower.includes('daa') && !qLower.includes('attendance') && !qLower.includes('mark') && !qLower.includes('exam')) {
        fallbackText = `I'm doing well, thank you for checking in! I'm here as your KARE Academic AI companion. Whether you have questions about classes, need someone to break down a difficult topic, or just want to chat through how college is going, I'm happy to help. What's on your mind?`;
      }

      // Check if matches an uploaded document chunk from Teacher
      if (!fallbackText && relevantChunks.length > 0) {
        const topChunk = relevantChunks[0];
        const queryTerms = qLower.split(/\s+/).filter((w) => w.length > 2);
        const hasTextMatch = queryTerms.some(
          (t) =>
            topChunk.text.toLowerCase().includes(t) ||
            topChunk.docTitle.toLowerCase().includes(t) ||
            topChunk.category.toLowerCase().includes(t)
        );

        if (hasTextMatch || (topChunk.hybridScore && topChunk.hybridScore > 0.15)) {
          // Provide strictly what is needed from the content without dumping unneeded text
          const lines = topChunk.text.split('\n').map((l) => l.trim()).filter(Boolean);
          const matchedLine = lines.find((l) => queryTerms.some((t) => l.toLowerCase().includes(t)));
          fallbackText = matchedLine ? matchedLine.slice(0, 300) : lines.slice(0, 2).join(' ').slice(0, 250);
        }
      }

      if (!fallbackText) {
        if (qLower.includes('attendance') || qLower.includes('75%') || qLower.includes('condonation') || qLower.includes('detention') || qLower.includes('od')) {
          if (qLower.includes('condonation') || qLower.includes('medical')) {
            fallbackText = `Under KARE R2024 regulations, condonation for attendance between **65% and 74.9%** is considered strictly on genuine medical grounds or official OD representation, subject to Dean/VC approval.`;
          } else if (qLower.includes('detention') || qLower.includes('below 65') || qLower.includes('redo')) {
            fallbackText = `Attendance below **65%** results in course detention. Detained students must re-register for the course as a Redo Course in a subsequent semester.`;
          } else if (qLower.includes('od') || qLower.includes('on-duty')) {
            fallbackText = `On-Duty (OD) certificates must be submitted to the department within **48 hours** of completing the event.`;
          } else {
            fallbackText = `Under **KARE R2024 regulations (Clause 1.1)**, the minimum mandatory attendance is **75% aggregate** across all registered courses to appear for End Semester Examinations.`;
          }
        } else if (
          (qLower.includes('daa') || qLower.includes('212cse3301') || qLower.includes('algorithm')) &&
          (qLower.includes('when') || qLower.includes('schedule') || qLower.includes('class') || qLower.includes('time') || qLower.includes('slot') || qLower.includes('period') || qLower.includes('venue'))
        ) {
          fallbackText = `**DAA (212CSE3301) Schedule:**\n• Monday: 04:00 – 04:50 PM\n• Tuesday: 11:00 AM – 12:50 PM\n• Thursday: 04:00 – 04:50 PM\n• Friday: 11:00 – 11:50 AM (Room AB-301, Mrs. J. Benita).`;
        } else if (
          (qLower.includes('os') || qLower.includes('operating system') || qLower.includes('212cse3303')) &&
          (qLower.includes('when') || qLower.includes('schedule') || qLower.includes('class') || qLower.includes('time') || qLower.includes('slot') || qLower.includes('period') || qLower.includes('venue'))
        ) {
          fallbackText = `**Operating Systems (212CSE3303) Schedule:**\n• Monday: 09:00 – 10:50 AM\n• Tuesday: 10:00 – 10:50 AM\n• Wednesday: 04:00 – 04:50 PM\n• Friday: 01:00 – 01:50 PM (Room AB-301, Dr. A. Parivazhagan).`;
        } else if (
          (qLower.includes('deep learning') || qLower.includes('213cse3301')) &&
          (qLower.includes('when') || qLower.includes('schedule') || qLower.includes('class') || qLower.includes('time') || qLower.includes('slot') || qLower.includes('period') || qLower.includes('venue'))
        ) {
          fallbackText = `**Deep Learning (213CSE3301) Schedule:**\n• Theory: Monday 11:00–11:50 AM, Tuesday 03:00–03:50 PM, Thursday 03:00–03:50 PM (Room AB-301)\n• Lab: Friday 09:00 – 10:50 AM in GPU Supercomputing Lab (Room CB-204).`;
        } else if (qLower.includes('lab') || qLower.includes('laboratory') || qLower.includes('practical') || qLower.includes('cb-204') || qLower.includes('gpu')) {
          fallbackText = `**Laboratory Session:**\n• **Deep Learning Lab (213CSE3301):** Friday 09:00 AM – 10:50 AM in **Room CB-204 (GPU Supercomputing Lab)**.`;
        } else if (qLower.includes('cat101') || qLower.includes('soft skill') || qLower.includes('aptitude')) {
          fallbackText = `**CAT101 (Soft Skills & Aptitude) Schedule:**\n• Monday, Tuesday & Wednesday: 02:00 – 02:50 PM in **Hall 8309**.`;
        } else if (qLower.includes('daa') || qLower.includes('212cse3301') || qLower.includes('algorithm')) {
          fallbackText =
            `Key preparation topics for **DAA (212CSE3301)**:\n• **Unit I:** Recurrence relations & Master Theorem\n• **Unit II:** Greedy algorithms (Dijkstra, Fractional Knapsack)\n• **Unit III:** Dynamic Programming (0/1 Knapsack, LCS, Matrix Chain Multiplication)\n• **Lab:** Implementations in C++ or Python.`;
        } else if (qLower.includes('deep learning') || qLower.includes('213cse3301') || qLower.includes('pytorch') || qLower.includes('gpu')) {
          fallbackText =
            `For **Deep Learning (213CSE3301)**:\n• **Theory:** Backpropagation, CNN architectures (AlexNet, ResNet), PyTorch\n• **Lab Location:** GPU Supercomputing Lab (Room CB-204) with RTX 4080 workstations\n• **Submissions:** Due every Friday by 5:00 PM on Git.`;
        } else if (qLower.includes('cgpa') || qLower.includes('marks') || qLower.includes('passing') || qLower.includes('grade') || qLower.includes('evaluation') || qLower.includes('cia') || qLower.includes('ese')) {
          if (qLower.includes('cia') || qLower.includes('internal')) {
            fallbackText = `Continuous Internal Assessment (CIA) is conducted for **50 marks**, evaluated through Sessional Tests, Model Exam, and assignments.`;
          } else if (qLower.includes('grade') || qLower.includes('grading')) {
            fallbackText = `**KARE R2024 Grading Scale:**\n• **O:** 90–100 (GP 10)\n• **A+:** 80–89 (GP 9)\n• **A:** 70–79 (GP 8)\n• **B+:** 60–69 (GP 7)\n• **B:** 50–59 (GP 6)\n• **RA:** <50 aggregate (GP 0).`;
          } else {
            fallbackText = `Under **KARE R2024 regulations**, the passing criteria are:\n• **End Semester Exam (ESE):** Minimum 40% (20 out of 50 marks)\n• **Aggregate (CIA + ESE):** Minimum 50% overall (50 out of 100 marks).`;
          }
        } else if (qLower.includes('placement') || qLower.includes('internship') || qLower.includes('zoho') || qLower.includes('lpa')) {
          if (qLower.includes('internship')) {
            fallbackText = `A mandatory 6–8 week summer internship is required between Semesters 6 and 7, transferable for course credits.`;
          } else {
            fallbackText = `For **Super Dream campus placements (>10 LPA)**:\n• Minimum eligibility: **7.5 CGPA** with zero active backlogs\n• Core screening focus: Data structures, Dynamic Programming, and algorithmic coding rounds.`;
          }
        } else if (
          qLower.includes('timetable') ||
          qLower.includes('time table') ||
          qLower.includes('schedule') ||
          qLower.includes('class') ||
          qLower.includes('period') ||
          qLower.includes('slot') ||
          qLower.includes('monday') ||
          qLower.includes('tuesday') ||
          qLower.includes('wednesday') ||
          qLower.includes('thursday') ||
          qLower.includes('friday')
        ) {
          if (qLower.includes('monday')) {
            fallbackText = `**Monday Class Schedule (B.Tech CSE - Section 24S10):**\n• **09:00 - 09:50 AM:** 212CSE3303 Operating Systems\n• **10:00 - 10:50 AM:** 212CSE3303 Operating Systems\n• **11:00 - 11:50 AM:** 213CSE3301 Deep Learning\n• **02:00 - 02:50 PM:** CAT101 Soft Skills & Aptitude (Hall 8309)\n• **04:00 - 04:50 PM:** 212CSE3301 Design and Analysis of Algorithms`;
          } else if (qLower.includes('tuesday')) {
            fallbackText = `**Tuesday Class Schedule (B.Tech CSE - Section 24S10):**\n• **10:00 - 10:50 AM:** 212CSE3303 Operating Systems\n• **11:00 - 11:50 AM:** 212CSE3301 DAA\n• **12:00 - 12:50 PM:** 212CSE3301 DAA\n• **02:00 - 02:50 PM:** CAT101 Soft Skills & Aptitude (Hall 8309)\n• **03:00 - 03:50 PM:** 213CSE3301 Deep Learning\n• **04:00 - 04:50 PM:** 212CSE3302 Computer Networks`;
          } else if (qLower.includes('wednesday')) {
            fallbackText = `**Wednesday Class Schedule (B.Tech CSE - Section 24S10):**\n• **02:00 - 02:50 PM:** CAT101 Soft Skills & Aptitude (Hall 8309)\n• **04:00 - 04:50 PM:** 212CSE3303 Operating Systems`;
          } else if (qLower.includes('thursday')) {
            fallbackText = `**Thursday Class Schedule (B.Tech CSE - Section 24S10):**\n• **10:00 - 10:50 AM:** 212CSE3302 Computer Networks\n• **01:00 - 01:50 PM:** 212CSE3302 Computer Networks\n• **02:00 - 02:50 PM:** 212CSE3302 Computer Networks\n• **03:00 - 03:50 PM:** 213CSE3301 Deep Learning\n• **04:00 - 04:50 PM:** 212CSE3301 DAA`;
          } else if (qLower.includes('friday')) {
            fallbackText = `**Friday Class Schedule (B.Tech CSE - Section 24S10):**\n• **09:00 - 09:50 AM:** 213CSE3301 Deep Learning Lab (CB-204)\n• **10:00 - 10:50 AM:** 213CSE3301 Deep Learning Lab (CB-204)\n• **11:00 - 11:50 AM:** 212CSE3301 DAA\n• **01:00 - 01:50 PM:** 212CSE3303 Operating Systems\n• **02:00 - 02:50 PM:** 212CSE3302 Computer Networks`;
          } else if (qLower.includes('full') || qLower.includes('complete') || qLower.includes('all days')) {
            fallbackText = `**Weekly Academic Timetable (B.Tech CSE - Section 24S10):**\n\n• **Monday:** 09:00–10:50 Operating Systems | 11:00–11:50 Deep Learning | 14:00–14:50 Soft Skills | 16:00–16:50 DAA\n• **Tuesday:** 10:00–10:50 Operating Systems | 11:00–12:50 DAA | 14:00–14:50 Soft Skills | 15:00–15:50 Deep Learning | 16:00–16:50 Computer Networks\n• **Wednesday:** 14:00–14:50 Soft Skills | 16:00–16:50 Operating Systems\n• **Thursday:** 10:00–10:50 Computer Networks | 13:00–14:50 Computer Networks | 15:00–15:50 Deep Learning | 16:00–16:50 DAA\n• **Friday:** 09:00–10:50 Deep Learning Lab (CB-204) | 11:00–11:50 DAA | 13:00–13:50 Operating Systems | 14:00–14:50 Computer Networks`;
          } else {
            fallbackText = `Here is your timetable summary for Section 24S10 (B.Tech CSE):\n• Theory classes run Monday to Friday in Room AB-301.\n• Deep Learning Lab is Friday morning (09:00 – 10:50 AM) in CB-204.\n• Which specific day or course schedule would you like me to tell you?`;
          }
        } else {
          fallbackText =
            relevantChunks.length > 0
              ? `${relevantChunks[0].text.slice(0, 240)}...`
              : `Under KARE R2024 academic regulations, please specify your query regarding course syllabus, attendance rules, exam marks, or circulars for a direct answer.`;
        }
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: [],
        matchedChunks: relevantChunks,
        engine: 'KARE Academic AI Engine'
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const clearChatHistory = () => {
    setChatMessages([
      {
        id: 'welcome-fresh',
        sender: 'ai',
        text: `Hey Brightson! Fresh chat session started. What academic question can I help you with today?`,
        timestamp: 'Just now',
        citations: []
      }
    ]);
  };

  return (
    <AiKnowledgeContext.Provider
      value={{
        documents,
        addDocument,
        addMultipleDocuments,
        loadPresetPack,
        loadAllPresets,
        deleteDocument,
        clearAllDocuments,
        resetToDefaultDocuments,
        isIndexing,
        indexedCount,
        lastIndexedAt,
        triggerReindex,
        teacherDirectives,
        updateTeacherDirectives,
        chatMessages,
        sendMessage,
        clearChatHistory,
        isThinking
      }}
    >
      {children}
    </AiKnowledgeContext.Provider>
  );
}

export function useAiKnowledge() {
  const context = useContext(AiKnowledgeContext);
  if (!context) {
    throw new Error('useAiKnowledge must be used within an AiKnowledgeProvider');
  }
  return context;
}
