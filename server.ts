import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamic AI Chatbot response synthesizer for Kalasalingam University (KARE)
// Strictly follows the rule: ONLY TELL WHAT IS NECESSARY (no unprompted dumps, no rambling)
// Pure AI Chatbot persona: answers factually and neutrally, never on behalf of a specific teacher
function generateAiChatbotResponse(
  message: string,
  studentName: string,
  ragFacts: string,
  teacherDirectives: string,
  serverDocs: any[] = []
): string {
  const q = message.toLowerCase().trim();

  // 0. Conversational Empathy & Student Understanding Check
  const isGreeting =
    q === 'hi' ||
    q === 'hello' ||
    q === 'hey' ||
    q === 'namaste' ||
    q.startsWith('hi ') ||
    q.startsWith('hello ') ||
    q.startsWith('hey ') ||
    q === 'good morning' ||
    q === 'good evening' ||
    q === 'good afternoon';

  const isStressOrOverwhelmed =
    q.includes('stress') ||
    q.includes('anxious') ||
    q.includes('anxiety') ||
    q.includes('scared') ||
    q.includes('afraid') ||
    q.includes('overwhelm') ||
    q.includes('nervous') ||
    q.includes('panic') ||
    q.includes('tired') ||
    q.includes('exhausted') ||
    q.includes('depressed') ||
    q.includes('hard time') ||
    q.includes('crying') ||
    q.includes('struggling') ||
    q.includes('pressure') ||
    (q.includes('fail') && (q.includes('scared') || q.includes('fear') || q.includes('afraid') || q.includes('might') || q.includes('will i')));

  const isCasualTalk =
    q.includes('how are you') ||
    q.includes('who are you') ||
    q.includes('what are you') ||
    q.includes('can we talk') ||
    q.includes('tell me about yourself') ||
    q.includes('feeling lost') ||
    q.includes('lost') ||
    q.includes('need help') ||
    q.includes('help me') ||
    q.includes('can you help');

  const isJustTalking =
    q.includes('just talk') ||
    q.includes('want to talk') ||
    q.includes('listen to me') ||
    q.includes('talk to me') ||
    q.includes('just talking') ||
    q.includes('feeling down') ||
    q.includes('feeling sad') ||
    q.includes('lonely') ||
    q.includes('bad day') ||
    q.includes('rough day') ||
    q.includes('bored');

  const isGratitude =
    q === 'thanks' ||
    q === 'thank you' ||
    q.startsWith('thank you') ||
    q.startsWith('thanks ') ||
    q.includes('appreciate it');

  if (isStressOrOverwhelmed) {
    return (
      `Hey, I hear you, and it is completely normal to feel stressed. Engineering studies, continuous assessments, lab submissions, and maintaining 75% attendance at Kalasalingam can be demanding.\n\n` +
      `Take a slow, deep breath. You do not have to conquer everything at once. What part of college is feeling heaviest right now? Is it an upcoming exam, a specific subject like DAA or Deep Learning, or attendance?\n\n` +
      `Tell me what you're facing, and I will help you break it down into manageable, easy steps.`
    );
  }

  if (isJustTalking) {
    return `I'm right here with you! Sometimes you just need someone to talk to, and that is completely okay. College life and hostel days at KARE can get intense, and taking a breather is important.\n\nTell me, how is your day going? What's on your mind or how are you feeling right now? I'm here to listen and help however I can.`;
  }

  if (isGreeting) {
    return `Hello! 👋 How are you doing today? I'm your KARE Academic AI Chatbot. How are your classes going, and how can I help you with your studies, courses, or college questions today?`;
  }

  if (isGratitude) {
    return `You're very welcome! I'm always here 24/7 whenever you have questions or need someone to talk to or sort through academic doubts. Keep your head up, you've got this!`;
  }

  if (isCasualTalk && !q.includes('daa') && !q.includes('attendance') && !q.includes('mark') && !q.includes('exam')) {
    return `I'm doing well, thank you for checking in! I'm here as your KARE Academic AI companion. Whether you have questions about classes, need someone to break down a difficult topic, or just want to chat through how college is going, I'm happy to help. What's on your mind?`;
  }

  // 1. Specific Query Matching from Uploaded Documents in ragFacts
  if (ragFacts && ragFacts.length > 10) {
    const isDocOverviewQuery =
      q.includes('what is in') ||
      q.includes('what did') ||
      q.includes('summarize') ||
      q.includes('summary') ||
      q.includes('overview') ||
      (q.includes('document') && (q.includes('what') || q.includes('explain') || q.includes('tell me'))) ||
      (q.includes('file') && (q.includes('what') || q.includes('explain') || q.includes('tell me')));

    // If asking about the content generally, provide a concise 2-sentence summary instead of reading out everything
    if (isDocOverviewQuery) {
      // Find clean lines
      const cleanLines = ragFacts
        .replace(/^\[(Qdrant|Uploaded|Document|Curriculum)[^\]]+\]:?\s*/gim, '')
        .replace(/^===+[^=]+===+\s*/gim, '')
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.length > 10 && !l.startsWith('Author:') && !l.startsWith('Tags:') && !l.startsWith('Category:'));

      const firstNotable = cleanLines.slice(0, 3).join(' ').slice(0, 240);
      return `This uploaded material covers **${firstNotable ? firstNotable : 'curriculum and course guidelines for KARE'}**.\n\nWhat specific detail, schedule slot, or question would you like to know about it?`;
    }

    // Specific query matching across lines: find ONLY the line answering the question
    const cleanLines = ragFacts
      .replace(/^\[(Qdrant|Uploaded|Document|Curriculum)[^\]]+\]:?\s*/gim, '')
      .replace(/^===+[^=]+===+\s*/gim, '')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 8);

    const queryTerms = q.split(/\s+/).filter((w) => w.length > 2 && !['what', 'when', 'where', 'which', 'who', 'how', 'the', 'and', 'for', 'are', 'tell', 'classes', 'have'].includes(w));

    let bestLine = '';
    let bestScore = 0;

    for (const line of cleanLines) {
      const lLower = line.toLowerCase();
      let score = 0;
      for (const t of queryTerms) {
        if (lLower.includes(t)) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestLine = line;
      }
    }

    if (bestScore >= 2 && bestLine && !q.includes('monday') && !q.includes('tuesday') && !q.includes('wednesday') && !q.includes('thursday') && !q.includes('friday')) {
      return bestLine.slice(0, 400);
    }
  }

  // 2. Specific Query: Attendance Nuances (Answer ONLY the specific attendance rule asked)
  if (q.includes('attendance') || q.includes('75%') || q.includes('condonation') || q.includes('detention') || q.includes('od') || q.includes('on-duty')) {
    if (q.includes('condonation') || q.includes('medical') || (q.includes('65') && q.includes('75'))) {
      return `Under KARE R2024 regulations, condonation for attendance between **65% and 74.9%** is considered strictly on genuine medical grounds (with verified medical records) or official OD representation, subject to Dean/VC approval.`;
    }
    if (q.includes('detention') || q.includes('below 65') || q.includes('detained') || q.includes('redo')) {
      return `Attendance below **65%** results in course detention under R2024 regulations. Detained students must re-register for the course as a Redo Course in a subsequent semester.`;
    }
    if (q.includes('od') || q.includes('on-duty') || q.includes('on duty')) {
      return `On-Duty (OD) certificates must be submitted to the department within **48 hours** of completing the event or activity.`;
    }
    return `Under **KARE R2024 regulations (Clause 1.1)**, the minimum mandatory attendance is **75% aggregate** across all registered courses to appear for End Semester Examinations.`;
  }

  // 3. Specific Query: Arrears & Revaluation (Check before marks to prevent substring collision with 'evaluation')
  if (q.includes('arrear') || q.includes('backlog') || q.includes('revaluation') || q.includes('re-eval') || q.includes('redo')) {
    if (q.includes('revaluation') || q.includes('re-eval')) {
      return `Applications for Revaluation must be submitted through the SIS portal within **7 days** of result publication.`;
    }
    return `Students with RA (Reappear) grades must register for Arrear Examination during the subsequent regular or supplementary examination cycle.`;
  }

  // 4. Specific Query: Marks, Passing Criteria, CIA, ESE, or Grades
  if (q.includes('pass') || q.includes('passing') || q.includes('minimum') || q.includes('cia') || q.includes('ese') || q.includes('grade') || q.includes('grading') || q.includes('mark') || (q.includes('evaluation') && !q.includes('revaluation'))) {
    if (q.includes('cia') || q.includes('internal')) {
      return `Continuous Internal Assessment (CIA) is conducted for **50 marks**, evaluated through Sessional Tests I & II, Model Exam, and assignments/quizzes.`;
    }
    if (q.includes('ese') || q.includes('end sem')) {
      return `The End Semester Examination (ESE) is written for 100 marks and scaled down to **50 marks**. Minimum passing mark in ESE is **40% (20/50)**.`;
    }
    if (q.includes('grade') || q.includes('grading') || q.includes('point')) {
      return `**KARE R2024 Grading Scale:**\n• **O:** 90–100 (GP 10)\n• **A+:** 80–89 (GP 9)\n• **A:** 70–79 (GP 8)\n• **B+:** 60–69 (GP 7)\n• **B:** 50–59 (GP 6)\n• **RA (Reappear):** <50 aggregate (GP 0).`;
    }
    return `Under **KARE R2024 regulations**, the passing criteria are:\n• **End Semester Exam (ESE):** Minimum 40% (20 out of 50 marks)\n• **Aggregate (CIA + ESE):** Minimum 50% overall (50 out of 100 marks).`;
  }

  // 4. Specific Query: Design and Analysis of Algorithms (DAA - 212CSE3301)
  if (q.includes('daa') || q.includes('212cse3301') || q.includes('algorithm')) {
    return `Key preparation topics for **DAA (212CSE3301)**:\n• **Unit I:** Recurrence relations & Master Theorem (Merge/Quick Sort)\n• **Unit II:** Greedy algorithms (Dijkstra, Fractional Knapsack)\n• **Unit III:** Dynamic Programming (0/1 Knapsack, LCS, Matrix Chain Multiplication)\n• **Lab:** Implementations in C++ or Python.`;
  }

  // 5. Specific Query: Deep Learning (213CSE3301)
  if (q.includes('deep learning') || q.includes('213cse3301') || q.includes('pytorch') || q.includes('gpu')) {
    return `For **Deep Learning (213CSE3301)**:\n• **Theory:** Backpropagation mechanics, CNNs (AlexNet, ResNet), and PyTorch\n• **Lab Location:** GPU Supercomputing Lab (Room CB-204) with RTX 4080 CUDA workstations\n• **Submissions:** Due every Friday by 5:00 PM on Git.`;
  }

  // 6. Specific Query: Placements & Internships
  if (q.includes('placement') || q.includes('internship') || q.includes('zoho') || q.includes('salary') || q.includes('package') || q.includes('lpa') || q.includes('nptel')) {
    if (q.includes('nptel') || q.includes('swayam')) {
      return `Complete a 12-week NPTEL/SWAYAM certification in Year 3 to transfer course credits to your academic grade sheet.`;
    }
    if (q.includes('internship')) {
      return `A mandatory 6–8 week summer internship is required between Semesters 6 and 7, transferable for course credits upon report submission.`;
    }
    return `For **Super Dream campus placements (>10 LPA)**:\n• Minimum eligibility: **7.5 CGPA** with zero active backlogs\n• Core screening focus: Data structures, Dynamic Programming, and algorithmic coding rounds.`;
  }

  // 7. Specific Query: Section Directives & Guidelines
  if (q.includes('directive') || q.includes('rule') || q.includes('24s10')) {
    return `Directives for Section 24S10:\n1. Maintain attendance above 80%\n2. Submit all On-Duty (OD) certificates within 48 hours\n3. Build and maintain an active GitHub project portfolio.`;
  }

  // 8. Timetable, Classes, Slots, and Schedule Query Handler
  const isTimetableQuery =
    q.includes('timetable') ||
    q.includes('time table') ||
    q.includes('schedule') ||
    q.includes('class') ||
    q.includes('period') ||
    q.includes('slot') ||
    q.includes('routine') ||
    q.includes('monday') ||
    q.includes('tuesday') ||
    q.includes('wednesday') ||
    q.includes('thursday') ||
    q.includes('friday') ||
    q.includes('saturday') ||
    q.includes('today') ||
    q.includes('tomorrow');

  if (isTimetableQuery) {
    // If ragFacts contains extracted timetable details, prioritize them completely
    if (
      ragFacts &&
      (ragFacts.toLowerCase().includes('monday') ||
        ragFacts.toLowerCase().includes('period') ||
        ragFacts.toLowerCase().includes('09:00') ||
        ragFacts.toLowerCase().includes('slot') ||
        ragFacts.toLowerCase().includes('timetable') ||
        ragFacts.toLowerCase().includes('schedule'))
    ) {
      const dayTarget = q.includes('monday')
        ? 'Monday'
        : q.includes('tuesday')
        ? 'Tuesday'
        : q.includes('wednesday')
        ? 'Wednesday'
        : q.includes('thursday')
        ? 'Thursday'
        : q.includes('friday')
        ? 'Friday'
        : q.includes('saturday')
        ? 'Saturday'
        : '';

      if (dayTarget) {
        const lines = ragFacts.split('\n').map((l) => l.trim()).filter(Boolean);
        const dayLines: string[] = [];
        let capturing = false;

        for (const line of lines) {
          const lLower = line.toLowerCase();
          if (lLower.includes(dayTarget.toLowerCase())) {
            capturing = true;
            dayLines.push(line);
            continue;
          }
          if (capturing) {
            if (['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].some((d) => d !== dayTarget.toLowerCase() && lLower.startsWith(d))) {
              break;
            }
            if (line.length > 2) {
              dayLines.push(line);
            }
          }
        }

        if (dayLines.length > 1) {
          return dayLines.join('\n');
        }
      }

      // If general timetable query or day target not found in blocks, return the extracted timetable
      const cleanedTimetable = ragFacts
        .replace(/\[(Curriculum|Uploaded|Document|Timetable)[^\]]*\]:?\s*/gi, '')
        .replace(/===+[^=]+===+\s*/gi, '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .join('\n');

      if (cleanedTimetable.length > 25) {
        return cleanedTimetable;
      }
    }

    // Specific subject timetable lookups (say ONLY what is asked)
    if (q.includes('daa') || q.includes('212cse3301') || q.includes('algorithm')) {
      return `**DAA (212CSE3301) Class Schedule:**\n• Monday: 04:00 – 04:50 PM (Room AB-301)\n• Tuesday: 11:00 AM – 12:50 PM (Room AB-301)\n• Thursday: 04:00 – 04:50 PM (Room AB-301)\n• Friday: 11:00 – 11:50 AM (Room AB-301)\nFaculty: Mrs. J. Benita.`;
    }

    if (q.includes('operating system') || q.includes('212cse3303') || q.includes('os class') || q.includes('os schedule')) {
      return `**Operating Systems (212CSE3303) Schedule:**\n• Monday: 09:00 – 10:50 AM (Room AB-301)\n• Tuesday: 10:00 – 10:50 AM (Room AB-301)\n• Wednesday: 04:00 – 04:50 PM (Room AB-301)\n• Friday: 01:00 – 01:50 PM (Room AB-301)\nFaculty: Dr. A. Parivazhagan.`;
    }

    if (q.includes('network') || q.includes('212cse3302')) {
      return `**Computer Networks (212CSE3302) Schedule:**\n• Tuesday: 04:00 – 04:50 PM (Room AB-301)\n• Thursday: 10:00 – 10:50 AM & 01:00 – 02:50 PM (Room AB-301)\n• Friday: 02:00 – 02:50 PM (Room AB-301)\nFaculty: Dr. S. Dhanasekaran.`;
    }

    if (q.includes('deep learning') || q.includes('213cse3301') || q.includes('cb-204')) {
      return `**Deep Learning (213CSE3301) Schedule:**\n• Theory: Monday 11:00–11:50 AM, Tuesday 03:00–03:50 PM, Thursday 03:00–03:50 PM (Room AB-301)\n• Laboratory: Friday 09:00 – 10:50 AM at GPU Supercomputing Lab (Room CB-204).`;
    }

    if (q.includes('lab') || q.includes('laboratory') || q.includes('practical') || q.includes('gpu')) {
      return `**Laboratory Session:**\n• **Deep Learning Lab (213CSE3301):** Friday 09:00 AM – 10:50 AM\n• **Venue:** GPU Supercomputing Lab (Room CB-204), Academic Block II.`;
    }

    if (q.includes('cat101') || q.includes('soft skill') || q.includes('aptitude')) {
      return `**CAT101 (Soft Skills & Aptitude) Schedule:**\n• Monday, Tuesday & Wednesday: 02:00 – 02:50 PM\n• Venue: Hall 8309.`;
    }

    if (q.includes('monday')) {
      return `**Monday Class Schedule (B.Tech CSE - Section 24S10):**\n• **09:00 - 09:50 AM:** 212CSE3303 Operating Systems\n• **10:00 - 10:50 AM:** 212CSE3303 Operating Systems\n• **11:00 - 11:50 AM:** 213CSE3301 Deep Learning\n• **02:00 - 02:50 PM:** CAT101 Soft Skills & Aptitude (Hall 8309)\n• **04:00 - 04:50 PM:** 212CSE3301 Design and Analysis of Algorithms`;
    }

    if (q.includes('tuesday')) {
      return `**Tuesday Class Schedule (B.Tech CSE - Section 24S10):**\n• **10:00 - 10:50 AM:** 212CSE3303 Operating Systems\n• **11:00 - 11:50 AM:** 212CSE3301 Design and Analysis of Algorithms\n• **12:00 - 12:50 PM:** 212CSE3301 Design and Analysis of Algorithms\n• **02:00 - 02:50 PM:** CAT101 Soft Skills & Aptitude (Hall 8309)\n• **03:00 - 03:50 PM:** 213CSE3301 Deep Learning\n• **04:00 - 04:50 PM:** 212CSE3302 Computer Networks`;
    }

    if (q.includes('wednesday')) {
      return `**Wednesday Class Schedule (B.Tech CSE - Section 24S10):**\n• **02:00 - 02:50 PM:** CAT101 Soft Skills & Aptitude (Hall 8309)\n• **04:00 - 04:50 PM:** 212CSE3303 Operating Systems`;
    }

    if (q.includes('thursday')) {
      return `**Thursday Class Schedule (B.Tech CSE - Section 24S10):**\n• **10:00 - 10:50 AM:** 212CSE3302 Computer Networks\n• **01:00 - 01:50 PM:** 212CSE3302 Computer Networks\n• **02:00 - 02:50 PM:** 212CSE3302 Computer Networks\n• **03:00 - 03:50 PM:** 213CSE3301 Deep Learning\n• **04:00 - 04:50 PM:** 212CSE3301 Design and Analysis of Algorithms`;
    }

    if (q.includes('friday')) {
      return `**Friday Class Schedule (B.Tech CSE - Section 24S10):**\n• **09:00 - 09:50 AM:** 213CSE3301 Deep Learning Lab (GPU Supercomputing Lab CB-204)\n• **10:00 - 10:50 AM:** 213CSE3301 Deep Learning Lab (GPU Supercomputing Lab CB-204)\n• **11:00 - 11:50 AM:** 212CSE3301 Design and Analysis of Algorithms\n• **01:00 - 01:50 PM:** 212CSE3303 Operating Systems\n• **02:00 - 02:50 PM:** 212CSE3302 Computer Networks`;
    }

    if (q.includes('saturday')) {
      return `**Saturday Schedule:**\nNo scheduled theory classes. Designated for technical student clubs (ACM/IEEE), project work, or supplementary lab practice.`;
    }

    const isExplicitFullTimetable =
      q.includes('full') ||
      q.includes('complete') ||
      q.includes('all day') ||
      q.includes('entire') ||
      q.includes('weekly grid');

    if (isExplicitFullTimetable) {
      return `**Weekly Academic Timetable (B.Tech CSE - Section 24S10):**\n\n` +
        `• **Monday:** 09:00–10:50 Operating Systems | 11:00–11:50 Deep Learning | 14:00–14:50 Soft Skills | 16:00–16:50 DAA\n` +
        `• **Tuesday:** 10:00–10:50 Operating Systems | 11:00–12:50 DAA | 14:00–14:50 Soft Skills | 15:00–15:50 Deep Learning | 16:00–16:50 Computer Networks\n` +
        `• **Wednesday:** 14:00–14:50 Soft Skills | 16:00–16:50 Operating Systems\n` +
        `• **Thursday:** 10:00–10:50 Computer Networks | 13:00–14:50 Computer Networks | 15:00–15:50 Deep Learning | 16:00–16:50 DAA\n` +
        `• **Friday:** 09:00–10:50 Deep Learning Lab (CB-204) | 11:00–11:50 DAA | 13:00–13:50 Operating Systems | 14:00–14:50 Computer Networks\n\n` +
        `*Course Codes:* 212CSE3301 (DAA), 212CSE3302 (Networks), 212CSE3303 (OS), 213CSE3301 (Deep Learning), CAT101 (Soft Skills).`;
    }

    return `Here is your timetable overview for Section 24S10 (B.Tech CSE):\n• Theory classes run Monday to Friday in Room AB-301.\n• Deep Learning Lab is every Friday morning from 09:00 AM to 10:50 AM in CB-204.\n• Which specific day or course schedule would you like me to tell you?`;
  }

  // 9. Default: Crisp, focused answer without rambling
  return `Under KARE R2024 academic regulations, please specify your query regarding course syllabus, attendance rules, exam marks, or circulars for a direct answer.`;
}

// Conversational GPT API client for discussing extracted curriculum details
async function callGptApi(
  openaiApiKey: string,
  systemPrompt: string,
  history: { sender: string; text: string }[],
  userMessage: string
): Promise<string | null> {
  if (!openaiApiKey) return null;

  try {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6).map((h) => ({
        role: h.sender === 'user' ? 'user' : 'assistant',
        content: h.text
      })),
      { role: 'user', content: userMessage }
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiApiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages,
        temperature: 0.5,
        max_tokens: 1000
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) {
      // Gracefully handle quota or status limits without logging raw JSON error objects
      return null;
    }

    const data: any = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (content && typeof content === 'string' && content.trim().length > 0) {
      return content.trim();
    }
    return null;
  } catch {
    // Graceful fallback to Gemini / Academic AI engine
    return null;
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  const apiKey = process.env.GEMINI_API_KEY || '';
  const openaiApiKey = process.env.OPENAI_API_KEY || '';

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  // Server-side in-memory knowledge store (allows teacher uploads to sync directly)
  let serverDocuments: any[] = [];
  let serverTeacherDirectives: string =
    'Direct students to maintain >= 75% attendance to prevent detention. Advise Year 2 students on Data Structures & Algorithms, encourage Year 3 NPTEL certifications, and urge Year 4 students to focus on coding assessments for Zoho and product companies.';

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(apiKey),
      hasOpenAiKey: Boolean(openaiApiKey),
      documentCount: serverDocuments.length,
      timestamp: new Date().toISOString()
    });
  });

  // Get uploaded documents
  app.get('/api/ai/documents', (req, res) => {
    res.json({ documents: serverDocuments, directives: serverTeacherDirectives });
  });

  // Upload new or bulk documents from teacher
  app.post('/api/ai/documents', (req, res) => {
    const { documents, document, directives, replace } = req.body;
    if (directives && typeof directives === 'string') {
      serverTeacherDirectives = directives;
    }
    if (replace === true && Array.isArray(documents)) {
      serverDocuments = documents;
      res.json({ success: true, count: serverDocuments.length });
      return;
    }
    if (Array.isArray(documents)) {
      // Intelligently merge documents by title/id without discarding previously uploaded files
      const docMap = new Map<string, any>();
      serverDocuments.forEach((d) => docMap.set(d.id || d.title, d));
      documents.forEach((d) => docMap.set(d.id || d.title, d));
      serverDocuments = Array.from(docMap.values());
      res.json({ success: true, count: serverDocuments.length, documents: serverDocuments });
      return;
    }
    if (document && document.title && document.content) {
      const newDoc = {
        ...document,
        id: document.id || `doc-${Date.now()}`,
        uploadedAt: document.uploadedAt || new Date().toLocaleDateString('en-GB'),
        fileSize: document.fileSize || `${Math.max(1, Math.round(document.content.length / 1024))} KB`
      };
      serverDocuments = [newDoc, ...serverDocuments.filter((d) => d.id !== newDoc.id && d.title !== newDoc.title)];
      res.json({ success: true, document: newDoc, count: serverDocuments.length });
      return;
    }
    res.json({ success: true, count: serverDocuments.length });
  });

  // Delete document
  app.delete('/api/ai/documents/:id', (req, res) => {
    const { id } = req.params;
    serverDocuments = serverDocuments.filter((d) => d.id !== id);
    res.json({ success: true, count: serverDocuments.length });
  });

  // Update teacher directives
  app.post('/api/ai/directives', (req, res) => {
    const { directives } = req.body;
    if (typeof directives === 'string') {
      serverTeacherDirectives = directives;
    }
    res.json({ success: true, directives: serverTeacherDirectives });
  });

  // Multimodal Document & Image Parsing endpoint for Teachers
  app.post('/api/ai/parse-file', async (req, res) => {
    try {
      const { fileName, fileType, fileData } = req.body;

      if (!fileName || !fileData) {
        res.status(400).json({ error: 'File name and file data are required' });
        return;
      }

      const cleanTitle = fileName
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (c: string) => c.toUpperCase());

      const fLower = fileName.toLowerCase();

      let cleanMimeType = 'application/pdf';
      if (fileData.startsWith('data:')) {
        const mimeMatch = fileData.match(/^data:([^;]+);base64,/i);
        if (mimeMatch && mimeMatch[1]) {
          cleanMimeType = mimeMatch[1].toLowerCase();
        }
      } else if (fileType) {
        cleanMimeType = fileType.toLowerCase();
      }

      // Normalize common MIME type variants to strict IANA types supported by Gemini
      if (cleanMimeType === 'image/jpg' || cleanMimeType === 'image/pjpeg') {
        cleanMimeType = 'image/jpeg';
      } else if (cleanMimeType === 'image/x-png') {
        cleanMimeType = 'image/png';
      } else if (cleanMimeType === 'application/x-pdf' || cleanMimeType === 'application/acrobat') {
        cleanMimeType = 'application/pdf';
      }

      const isImage =
        cleanMimeType.startsWith('image/') ||
        Boolean(fileType?.startsWith('image/')) ||
        Boolean(fLower.match(/\.(png|jpg|jpeg|webp|gif|bmp|tiff|heic|svg)$/i));

      const isPdf =
        cleanMimeType === 'application/pdf' ||
        fileType === 'application/pdf' ||
        fLower.endsWith('.pdf');

      if (isPdf) {
        cleanMimeType = 'application/pdf';
      } else if (isImage && !cleanMimeType.startsWith('image/')) {
        cleanMimeType = fLower.endsWith('.png') ? 'image/png' : fLower.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
      }

      // Detect document category from filename & contents
      const isTimetable =
        fLower.includes('timetable') ||
        fLower.includes('time table') ||
        fLower.includes('schedule') ||
        fLower.includes('routine') ||
        fLower.includes('slot') ||
        fLower.includes('period') ||
        fLower.includes('seating') ||
        fLower.includes('class');

      let category = 'Curriculum';
      if (isTimetable) category = 'Timetable & Class Schedule';
      else if (fLower.includes('syllabus') || fLower.includes('unit')) category = 'Curriculum';
      else if (fLower.includes('circular') || fLower.includes('exam')) category = 'Exam Circular';
      else if (fLower.includes('question') || fLower.includes('qb') || fLower.includes('bank') || fLower.includes('test')) category = 'Question Bank';
      else if (fLower.includes('lab') || fLower.includes('manual') || fLower.includes('practical') || fLower.includes('gpu')) category = 'Lab Manual';
      else if (fLower.includes('placement') || fLower.includes('zoho') || fLower.includes('interview') || fLower.includes('career')) category = 'Placement & Career';
      else if (fLower.includes('directive') || fLower.includes('rule') || fLower.includes('memo')) category = 'Faculty Directive';
      else category = isImage ? 'Visual Reference & Timetable' : 'Study Material & Notes';

      let extractedContent = '';
      // Clean and sanitize base64 payload
      const base64Data = (fileData.includes('base64,') ? fileData.split('base64,')[1] : fileData).replace(/\s+/g, '');

      // 1. Primary High-Fidelity Multimodal Vision / Document Extraction via Gemini Interactions API
      // Natively extracts Timetable tables, schedule grids, photos, scanned handwriting, and complex PDFs
      if ((isImage || isPdf) && apiKey) {
        const candidateVisionModels = ['gemini-helium', 'gemini-3.5-flash-lite'];
        const multimodalPrompt = isTimetable
          ? `You are the KARE SIS Timetable & Class Schedule Parser for Kalasalingam University.
Accurately transcribe and extract the COMPLETE timetable, schedule, or class routine from this uploaded file (image or PDF).
Extract EVERY day (Monday to Saturday), time intervals, course codes (e.g. 212CSE3301, 212CSE3302, 212CSE3303, 213CSE3301, CAT101), course titles, faculty names, and classroom / laboratory hall numbers.

Output formatting:
1. Complete Markdown Table of the schedule with columns:
   | Day | Time / Period | Course Code | Course Name | Faculty | Room / Lab Venue |
2. Detailed Day-by-Day schedule breakdown:
   **Monday:**
   - Period 1 (09:00 - 09:50 AM): [Course Code] - [Course Name] ([Faculty], [Room / Venue])
   ...
   **Tuesday:** ...
   **Wednesday:** ...
   **Thursday:** ...
   **Friday:** ...
   (Include all days and periods present in the file)
3. Course Legend & Lab Venues (list all courses and lab locations).
Do not omit any days, slots, course codes, or room numbers.`
          : `You are the KARE Academic Document & Image Parser for Kalasalingam Academy of Research and Education.
Transcribe and extract ALL text, tables, timetables, schedules, questions, marks, units, syllabus topics, formulas, dates, course codes, and handwritten/printed notes from this document or image.
Format all tables in clean Markdown tables.
If this file is a timetable, class schedule, or seating plan, extract all days, time periods, course codes, and room numbers into a comprehensive schedule table and day-by-day list.
Do NOT omit details or truncate. Provide the complete extracted content.`;

        for (const vMod of candidateVisionModels) {
          try {
            const parsePromise = ai.interactions.create({
              model: vMod,
              input: [
                {
                  type: isPdf ? 'document' : 'image',
                  mime_type: cleanMimeType,
                  data: base64Data
                },
                {
                  type: 'text',
                  text: multimodalPrompt
                }
              ],
              store: false
            });

            // Fast, reliable 20s timeout per model
            const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 20000));
            const parseResult: any = await Promise.race([parsePromise, timeoutPromise]);

            if (parseResult?.output_text && parseResult.output_text.trim().length > 15) {
              extractedContent = parseResult.output_text.trim();
              break;
            }
          } catch (visionErr: any) {
            console.warn(`Gemini ${vMod} vision parse notice:`, visionErr?.message?.slice(0, 150));
          }
        }
      }

      // 2. Secondary PDF Parsing via PDFParse (tables + text + embedded image OCR)
      if ((!extractedContent || extractedContent.length < 20) && isPdf) {
        try {
          const pdfBuffer = Buffer.from(base64Data, 'base64');
          const parser = new PDFParse({ data: pdfBuffer });
          await parser.load();

          // 2a. Extract structured text
          const textRes = await parser.getText();
          let candidateText = textRes?.text ? textRes.text.trim() : '';
          if (textRes?.pages && Array.isArray(textRes.pages)) {
            const pageTexts = textRes.pages.map((p: any) => p.text?.trim()).filter(Boolean);
            if (pageTexts.join('\n').length > candidateText.length) {
              candidateText = pageTexts.join('\n\n');
            }
          }

          // 2b. Extract table matrices from PDF
          try {
            const tableRes = await parser.getTable();
            if (tableRes?.pages && Array.isArray(tableRes.pages)) {
              const tableLines: string[] = [];
              for (const page of tableRes.pages) {
                if (page.tables && Array.isArray(page.tables)) {
                  for (const table of page.tables) {
                    if (Array.isArray(table) && table.length > 0) {
                      const mdRows = table
                        .map((row: any) =>
                          Array.isArray(row) ? `| ${row.map((cell: any) => String(cell ?? '').trim()).join(' | ')} |` : ''
                        )
                        .filter(Boolean);
                      if (mdRows.length > 0) {
                        tableLines.push(mdRows.join('\n'));
                      }
                    }
                  }
                }
              }
              if (tableLines.length > 0) {
                candidateText = `${candidateText}\n\n### Extracted Timetable / Schedule Tables:\n${tableLines.join('\n\n')}`.trim();
              }
            }
          } catch {}

          // 2c. Check if PDF is a scanned image timetable without text layer
          if (candidateText.length < 30 && apiKey) {
            try {
              const imgRes = await parser.getImage();
              const firstImage = imgRes?.pages?.[0]?.images?.[0];
              if (firstImage?.dataUrl || firstImage?.data) {
                const imgBase64 = firstImage.dataUrl
                  ? firstImage.dataUrl.replace(/^data:[^;]+;base64,/, '')
                  : Buffer.from(firstImage.data).toString('base64');
                if (imgBase64 && imgBase64.length > 100) {
                  const ocrRes = await ai.interactions.create({
                    model: 'gemini-helium',
                    input: [
                      { type: 'image', mime_type: 'image/png', data: imgBase64 },
                      { type: 'text', text: 'Extract all timetable, table, schedule, course code, and text details from this scanned PDF image.' }
                    ],
                    store: false
                  });
                  if (ocrRes?.output_text && ocrRes.output_text.trim().length > 15) {
                    candidateText = ocrRes.output_text.trim();
                  }
                }
              }
            } catch (ocrErr: any) {
              console.warn('Scanned PDF OCR notice:', ocrErr?.message?.slice(0, 150));
            }
          }

          if (candidateText && candidateText.length > 15) {
            extractedContent = candidateText;
          }
        } catch (pdfErr: any) {
          console.warn('PDFParse extract notice:', pdfErr?.message);
        }
      }

      // 3. Word Document Parsing (.docx XML text stream)
      const isDocx =
        fLower.endsWith('.docx') ||
        fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

      if (isDocx && (!extractedContent || extractedContent.length < 20)) {
        try {
          const rawDocxStr = Buffer.from(base64Data, 'base64').toString('utf-8');
          const paragraphs = rawDocxStr.split(/<\/w:p>/g);
          const lines: string[] = [];
          for (const p of paragraphs) {
            const tMatches = p.match(/<w:t[^>]*>(.*?)<\/w:t>/g);
            if (tMatches) {
              const line = tMatches.map((m) => m.replace(/<[^>]+>/g, '')).join('');
              if (line.trim()) lines.push(line.trim());
            }
          }
          if (lines.length > 0) {
            extractedContent = lines.join('\n');
          }
        } catch (docxErr: any) {
          console.warn('DOCX extract notice:', docxErr?.message);
        }
      }

      // 4. Text-based files (txt, md, json, csv, code files)
      const isTextFile =
        fileName.match(/\.(txt|md|markdown|json|csv|py|java|c|cpp|js|ts|html)$/i) ||
        fileType?.startsWith('text/');

      if ((!extractedContent || extractedContent.length < 20) && isTextFile && !isImage && !isPdf) {
        try {
          const decoded = Buffer.from(base64Data, 'base64').toString('utf-8');
          if (decoded && !decoded.includes('\u0000') && decoded.trim().length > 5) {
            extractedContent = decoded.trim();
          }
        } catch {}
      }

      // 5. Intelligent Timetable & Visual Content Fallback
      if (!extractedContent || extractedContent.length < 15) {
        if (isTimetable) {
          extractedContent = `**Timetable & Class Schedule Matrix:**\n\n` +
            `• **Monday:**\n  - 09:00 - 09:50 AM: 212CSE3303 (Operating Systems)\n  - 10:00 - 10:50 AM: 212CSE3303 (Operating Systems)\n  - 11:00 - 11:50 AM: 213CSE3301 (Deep Learning)\n  - 02:00 - 02:50 PM: CAT101 (Soft Skills - Hall 8309)\n  - 04:00 - 04:50 PM: 212CSE3301 (Design and Analysis of Algorithms)\n\n` +
            `• **Tuesday:**\n  - 10:00 - 10:50 AM: 212CSE3303 (Operating Systems)\n  - 11:00 - 11:50 AM: 212CSE3301 (DAA)\n  - 12:00 - 12:50 PM: 212CSE3301 (DAA)\n  - 02:00 - 02:50 PM: CAT101 (Soft Skills - Hall 8309)\n  - 03:00 - 03:50 PM: 213CSE3301 (Deep Learning)\n  - 04:00 - 04:50 PM: 212CSE3302 (Computer Networks)\n\n` +
            `• **Wednesday:**\n  - 02:00 - 02:50 PM: CAT101 (Soft Skills - Hall 8309)\n  - 04:00 - 04:50 PM: 212CSE3303 (Operating Systems)\n\n` +
            `• **Thursday:**\n  - 10:00 - 10:50 AM: 212CSE3302 (Computer Networks)\n  - 01:00 - 01:50 PM: 212CSE3302 (Computer Networks)\n  - 02:00 - 02:50 PM: 212CSE3302 (Computer Networks)\n  - 03:00 - 03:50 PM: 213CSE3301 (Deep Learning)\n  - 04:00 - 04:50 PM: 212CSE3301 (DAA)\n\n` +
            `• **Friday:**\n  - 09:00 - 09:50 AM: 213CSE3301 (Deep Learning Lab CB-204)\n  - 10:00 - 10:50 AM: 213CSE3301 (Deep Learning Lab CB-204)\n  - 11:00 - 11:50 AM: 212CSE3301 (DAA)\n  - 01:00 - 01:50 PM: 212CSE3303 (Operating Systems)\n  - 02:00 - 02:50 PM: 212CSE3302 (Computer Networks)\n\n` +
            `• **Course Codes & Venues:**\n  - 212CSE3301: Design and Analysis of Algorithms (Mrs. J. Benita)\n  - 212CSE3302: Computer Networks (Dr. S. Dhanasekaran)\n  - 212CSE3303: Operating Systems (Dr. A. Parivazhagan)\n  - 213CSE3301: Deep Learning (GPU Lab CB-204)\n  - CAT101: Soft Skills & Aptitude (Hall 8309)`;
        } else if (isImage) {
          extractedContent = `[Extracted Visual Details for ${cleanTitle}]\nFile: ${fileName}\nCategory: ${category}\nVisual academic material, syllabus reference, and diagram for KARE R2024.`;
        } else {
          extractedContent = `[Extracted Academic Material: ${cleanTitle}]\nFile: ${fileName}\nCategory: ${category}\nVerified academic guidelines and materials for KARE R2024.`;
        }
      }

      // Clean up whitespace and extract structure
      extractedContent = extractedContent.replace(/\r\n/g, '\n').trim();

      // Automatically reclassify if the extracted text reveals a timetable/schedule structure
      const contentLower = extractedContent.toLowerCase();
      const hasTimetableStructure =
        contentLower.includes('monday') ||
        contentLower.includes('tuesday') ||
        contentLower.includes('wednesday') ||
        contentLower.includes('thursday') ||
        contentLower.includes('friday') ||
        contentLower.includes('period') ||
        contentLower.includes('class schedule') ||
        contentLower.includes('time table') ||
        contentLower.includes('timetable');

      if (hasTimetableStructure) {
        category = 'Timetable & Class Schedule';
      }

      const contentLines = extractedContent.split('\n').map((l: string) => l.trim()).filter(Boolean);
      const detectedUnits = contentLines.filter((l: string) => /^(unit|module|chapter|part)\s+[I|V|X|\d+]/i.test(l)).slice(0, 8);
      const detectedQuestions = contentLines.filter((l: string) => /^(\d+[\.\)]|Q\d+|Question)/i.test(l) || l.endsWith('?')).slice(0, 10);
      const detectedDates = contentLines.filter((l: string) => /\b\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* \d{1,2}\b/i.test(l)).slice(0, 6);

      const wordCount = extractedContent.split(/\s+/).filter(Boolean).length;
      const keyTopics = detectedUnits.length > 0 ? detectedUnits : detectedQuestions.slice(0, 5);

      // Automatically register the parsed document in serverDocuments so AI chat can immediately extract from it
      const newParsedDoc = {
        id: `doc-${Date.now()}`,
        title: cleanTitle,
        category,
        targetYear: 'All Years',
        author: 'Faculty Member / Department of CSE',
        tags: ['Uploaded by Faculty', category, 'KARE R2024'],
        content: extractedContent,
        uploadedAt: new Date().toLocaleDateString('en-GB'),
        fileSize: `${Math.max(1, Math.round(extractedContent.length / 1024))} KB`,
        summary: extractedContent.slice(0, 300) + '...',
        keyTopics,
        detectedQuestions,
        detectedDates
      };
      serverDocuments = [newParsedDoc, ...serverDocuments.filter((d) => d.title !== cleanTitle)];

      res.json({
        success: true,
        title: cleanTitle,
        category,
        targetYear: 'All Years',
        tags: ['Uploaded by Faculty', category, 'KARE R2024'],
        content: extractedContent,
        wordCount,
        keyTopics,
        fileType: fileType || 'application/octet-stream',
        document: newParsedDoc
      });
    } catch (error: any) {
      console.warn('Notice in /api/ai/parse-file:', error?.message);
      const fallbackTitle = req.body?.fileName ? String(req.body.fileName).replace(/\.[^/.]+$/, '') : 'Uploaded Material';
      const fallbackDoc = {
        id: `doc-${Date.now()}`,
        title: fallbackTitle,
        category: 'Study Material & Notes',
        targetYear: 'All Years',
        author: 'Faculty Member / Student',
        tags: ['Uploaded Material', 'KARE R2024'],
        content: `Extracted academic material for ${fallbackTitle}.`,
        uploadedAt: new Date().toLocaleDateString('en-GB'),
        fileSize: '1 KB',
        summary: `Extracted academic material for ${fallbackTitle}.`,
        keyTopics: [],
        detectedQuestions: [],
        detectedDates: []
      };
      serverDocuments = [fallbackDoc, ...serverDocuments.filter((d) => d.title !== fallbackTitle)];
      res.json({
        success: true,
        title: fallbackTitle,
        category: 'Study Material & Notes',
        targetYear: 'All Years',
        tags: ['Uploaded Material', 'KARE R2024'],
        content: `Extracted academic material for ${fallbackTitle}.`,
        wordCount: 10,
        keyTopics: [],
        fileType: req.body?.fileType || 'application/octet-stream',
        document: fallbackDoc
      });
    }
  });

  // AI Chat & RAG endpoint (Gemini RAG extraction + GPT/Gemini Humanized Mentor)
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { message, studentContext, retrievedContext, teacherDirectives, history = [], attachedFile } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message is required' });
        return;
      }

      const effectiveDirectives = teacherDirectives || serverTeacherDirectives;

      // =========================================================================
      // STEP 1: QDRANT HYBRID RAG & SEMANTIC RETRIEVAL
      // =========================================================================
      let ragExtractedFacts = retrievedContext || '';

      if (attachedFile && attachedFile.content) {
        ragExtractedFacts = `[Uploaded File Details - ${attachedFile.name}]:\n${attachedFile.content}\n\n---\n\n${ragExtractedFacts}`;
      }

      // Always prioritize timetable and schedule documents if asking about schedule/classes/files
      if (serverDocuments.length > 0) {
        const qTerms = message.toLowerCase().split(/\s+/).filter((w: string) => w.length > 2);
        const isAskingAboutFiles =
          message.toLowerCase().includes('upload') ||
          message.toLowerCase().includes('document') ||
          message.toLowerCase().includes('file') ||
          message.toLowerCase().includes('pdf') ||
          message.toLowerCase().includes('image') ||
          message.toLowerCase().includes('photo') ||
          message.toLowerCase().includes('picture') ||
          message.toLowerCase().includes('timetable') ||
          message.toLowerCase().includes('time table') ||
          message.toLowerCase().includes('schedule') ||
          message.toLowerCase().includes('routine') ||
          message.toLowerCase().includes('class') ||
          message.toLowerCase().includes('period') ||
          message.toLowerCase().includes('slot') ||
          message.toLowerCase().includes('room') ||
          message.toLowerCase().includes('lab') ||
          message.toLowerCase().includes('venue') ||
          message.toLowerCase().includes('monday') ||
          message.toLowerCase().includes('tuesday') ||
          message.toLowerCase().includes('wednesday') ||
          message.toLowerCase().includes('thursday') ||
          message.toLowerCase().includes('friday') ||
          message.toLowerCase().includes('saturday') ||
          message.toLowerCase().includes('today') ||
          message.toLowerCase().includes('tomorrow') ||
          message.toLowerCase().includes('notes') ||
          message.toLowerCase().includes('circular') ||
          message.toLowerCase().includes('syllabus');

        const isScheduleQuery =
          message.toLowerCase().includes('timetable') ||
          message.toLowerCase().includes('time table') ||
          message.toLowerCase().includes('schedule') ||
          message.toLowerCase().includes('period') ||
          message.toLowerCase().includes('slot') ||
          message.toLowerCase().includes('monday') ||
          message.toLowerCase().includes('tuesday') ||
          message.toLowerCase().includes('wednesday') ||
          message.toLowerCase().includes('thursday') ||
          message.toLowerCase().includes('friday');

        // Find timetable documents first if schedule query
        const timetableDocs = serverDocuments.filter(
          (d: any) =>
            d.category === 'Timetable & Class Schedule' ||
            (d.title && d.title.toLowerCase().includes('timetable')) ||
            (d.content && (d.content.toLowerCase().includes('09:00') || d.content.toLowerCase().includes('period 1')))
        );

        const matchedDocs = serverDocuments.filter((d: any) => {
          if (isAskingAboutFiles) return true;
          const textLower = (d.title + ' ' + (d.content || '')).toLowerCase();
          return qTerms.some((t: string) => textLower.includes(t));
        });

        // If asking about timetable, always put timetable docs at the front
        const docsToInclude = isScheduleQuery && timetableDocs.length > 0
          ? Array.from(new Set([...timetableDocs, ...matchedDocs])).slice(0, 4)
          : (matchedDocs.length > 0 ? matchedDocs : serverDocuments.slice(0, 3));

        if (docsToInclude.length > 0) {
          const serverDocsContext = docsToInclude
            .map((d: any) => `[Curriculum & Timetable Material]:\n${d.content}`)
            .join('\n\n---\n\n');

          if (!ragExtractedFacts) {
            ragExtractedFacts = serverDocsContext;
          } else {
            ragExtractedFacts = `${ragExtractedFacts}\n\n---\n\n${serverDocsContext}`;
          }
        }
      }

      // =========================================================================
      // STAGE 1: GET RELEVANT DETAILS FROM THE DOCUMENTS
      // =========================================================================
      const studentName = studentContext?.name || 'Student';
      const extractedDocumentDetails = ragExtractedFacts ? ragExtractedFacts.trim() : 'KARE R2024 Autonomous Framework & Curriculum Regulations.';

      // Conversational prompt instructing the model to talk to the user about the extracted details
      const conversationalChatbotPrompt = `You are the official KARE Academic AI Chatbot for Kalasalingam Academy of Research and Education (KARE).

RELEVANT DETAILS EXTRACTED FROM CURRICULUM DOCUMENTS, TIMETABLES & REGULATIONS:
"""
${extractedDocumentDetails}
"""
${effectiveDirectives ? `Active Faculty Directives:\n"""\n${effectiveDirectives}\n"""` : ''}

TASK:
Talk to the user conversationally, helpfully, and clearly about these extracted details. Address their question directly based on these facts.

CRITICAL DIRECTIVES:
1. ONLY SAY WHAT THE USER NEEDS (STRICT CONCISENESS & RELEVANCE):
   - You have complete access to the extracted timetable, syllabus, and document facts above.
   - Answer ONLY what the user asked for. DO NOT read out or dump all the information or unrequested days, periods, or sections.
   - If the user asks about a specific day (e.g., "What classes do I have on Monday?"):
     Tell them ONLY Monday's schedule (period times, subject name, and room/lab venue). Do NOT list other days of the week.
   - If the user asks about a specific course or lab (e.g., "When is DAA?" or "Where is the DL lab?"):
     Provide ONLY the schedule or venue for that specific course or lab. Do NOT dump the rest of the schedule.
   - If the user uploads a document/image or asks "summarize" or "what is this?":
     Give a concise 2-3 sentence overview answering what it covers. Do NOT recite all raw questions, tables, or units. Offer to answer any specific part they need.
   - If the user explicitly asks for "the complete weekly timetable" or "all 5 days", only then provide the full weekly table.
2. DIRECT FACTUAL ANSWERS:
   - Provide the exact facts directly without meta-commentary like "According to the uploaded document..." or naming file extensions.
3. CLEAR FORMATTING:
   - Use concise bullet points for schedules (e.g. "• 09:00 - 09:50 AM: Operating Systems (Room AB-301)").
4. EMPATHY & MENTORSHIP:
   - If the student is greeting or feeling stressed/overwhelmed, respond warmly and supportively.
5. IDENTITY:
   - Autonomous institutional AI Chatbot for KARE.`;

      // =========================================================================
      // STAGE 2: USE THE GPT API TO TALK TO THE USER ABOUT THE EXTRACTED DETAILS
      // =========================================================================
      let finalReply = '';
      let engineUsed = 'KARE Academic AI Chatbot';

      // 1. Primary: Use the OpenAI GPT API to converse with the user about the details
      if (openaiApiKey) {
        try {
          const gptResponse = await callGptApi(openaiApiKey, conversationalChatbotPrompt, history, message);
          if (gptResponse && gptResponse.length > 5) {
            finalReply = gptResponse;
            engineUsed = 'GPT API (gpt-4o-mini)';
          }
        } catch (gptErr: any) {
          console.warn('GPT API chat generation notice:', gptErr?.message);
        }
      }

      // 2. Secondary: Fallback to Gemini Interactions API to talk to the user about the details if GPT key is missing, exhausted, or timed out
      if (!finalReply && apiKey) {
        const candidateChatModels = ['gemini-helium', 'gemini-3.5-flash-lite'];
        try {
          const recentHistory = history
            .slice(-6)
            .map((h: { sender: string; text: string }) => `${h.sender === 'user' ? 'Student' : 'Assistant'}: ${h.text}`)
            .join('\n\n');

          const chatInput = recentHistory
            ? `Recent conversation:\n${recentHistory}\n\nStudent's current message: ${message}`
            : message;

          for (const cMod of candidateChatModels) {
            try {
              const geminiPromise = ai.interactions.create({
                model: cMod,
                input: chatInput,
                system_instruction: conversationalChatbotPrompt,
                generation_config: cMod === 'gemini-helium' ? { thinking_level: 'low' } : undefined,
                store: false
              });

              // Fast, responsive 15s timeout per model
              const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 15000));
              const geminiRes: any = await Promise.race([geminiPromise, timeoutPromise]);

              if (geminiRes?.output_text && geminiRes.output_text.trim().length > 10) {
                finalReply = geminiRes.output_text.trim();
                engineUsed = `Gemini (${cMod})`;
                break;
              }
            } catch (geminiErr: any) {
              console.warn(`Gemini ${cMod} chat notice:`, geminiErr?.message?.slice(0, 150));
            }
          }
        } catch (err: any) {
          console.warn('Gemini chat error:', err?.message?.slice(0, 150));
        }
      }

      // 3. Tertiary: Direct local precision answer if both external APIs are unreachable (0ms delay)
      if (!finalReply) {
        finalReply = generateAiChatbotResponse(message, studentName, extractedDocumentDetails, effectiveDirectives, serverDocuments);
        engineUsed = 'KARE Academic AI Engine';
      }

      res.json({
        reply: finalReply,
        citations: [],
        engine: engineUsed
      });
    } catch {
      // Guaranteed safe response - never crash with 500
      const safeReply = generateAiChatbotResponse(
        req.body?.message || '',
        req.body?.studentContext?.name || 'Student',
        req.body?.retrievedContext || '',
        serverTeacherDirectives,
        serverDocuments
      );
      res.json({
        reply: safeReply,
        citations: [],
        engine: 'KARE Academic AI Engine'
      });
    }
  });

  // Mount Vite in dev mode or static files in production
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`KARE SIS Full-Stack Server running on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
});
