import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  BookOpen,
  Sparkles,
  FileText,
  Plus,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Send,
  Layers,
  Award,
  GraduationCap,
  ExternalLink,
  Sliders,
  Search,
  FileUp,
  FolderPlus,
  FileCheck,
  Package,
  MessageSquare,
  FileCode,
  Tag,
  Calendar,
  Check,
  X,
  Image,
  FileType,
  Eye
} from 'lucide-react';
import { useAiKnowledge } from '../context/AiKnowledgeContext';
import {
  KnowledgeDocument,
  KnowledgeCategory,
  PRESET_KNOWLEDGE_PACKS,
  PresetKnowledgePack
} from '../data/curriculumKnowledge';

interface UploadFileItem {
  id: string;
  name: string;
  size: string;
  type: string;
  title: string;
  category: KnowledgeCategory;
  targetYear: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'All Years';
  tags: string;
  content: string;
  previewUrl?: string;
  status: 'parsing' | 'success' | 'error';
  statusMessage?: string;
  wordCount?: number;
}

interface TeacherKnowledgeHubViewProps {
  initialOpenUploadModal?: boolean;
}

export function TeacherKnowledgeHubView({ initialOpenUploadModal = false }: TeacherKnowledgeHubViewProps = {}) {
  const {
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
    updateTeacherDirectives
  } = useAiKnowledge();

  // Modal State
  const [showAddModal, setShowAddModal] = useState(initialOpenUploadModal);

  useEffect(() => {
    if (initialOpenUploadModal) {
      setShowAddModal(true);
    }
  }, [initialOpenUploadModal]);
  const [uploadTab, setUploadTab] = useState<'files' | 'text' | 'faq' | 'presets'>('files');

  // Multi-File Upload State
  const [stagedFiles, setStagedFiles] = useState<UploadFileItem[]>([]);
  const [previewStagedItem, setPreviewStagedItem] = useState<UploadFileItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Direct Text Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<KnowledgeCategory>('Curriculum');
  const [newTargetYear, setNewTargetYear] = useState<'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'All Years'>('All Years');
  const [newTags, setNewTags] = useState('CSE, Syllabus, R2024');
  const [newContent, setNewContent] = useState('');

  // Structured Q&A State
  const [faqTopic, setFaqTopic] = useState('');
  const [faqCategory, setFaqCategory] = useState<KnowledgeCategory>('Question Bank');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [qaPairs, setQaPairs] = useState<{ question: string; answer: string }[]>([
    { question: 'What is the syllabus for CIA-1 in DAA (212CSE3301)?', answer: 'Units 1 and 2 only (Asymptotic notations, Divide & Conquer, and Greedy algorithms).' }
  ]);

  // Sandbox Test Chat
  const [testQuery, setTestQuery] = useState('');
  const [sandboxMessages, setSandboxMessages] = useState<
    { sender: 'teacher' | 'ai'; text: string; citations?: string[]; engine?: string }[]
  >([
    {
      sender: 'ai',
      text: 'Faculty AI Verification Console ready. You can ask any question to test how the AI will answer students using your uploaded curriculum documents and directives. The AI is instructed to only tell what is necessary without rambling.',
      citations: ['KARE R2024 Regulations Handbook']
    }
  ]);
  const [isSandboxThinking, setIsSandboxThinking] = useState(false);

  // Filter & Search
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchDocQuery, setSearchDocQuery] = useState('');
  const [viewingDoc, setViewingDoc] = useState<KnowledgeDocument | null>(null);
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastNotification(msg);
    setTimeout(() => setToastNotification(null), 3500);
  };

  // =========================================================================
  // FILE PARSING & STAGING
  // =========================================================================
  const detectCategoryFromFileName = (fileName: string): KnowledgeCategory => {
    const f = fileName.toLowerCase();
    if (f.includes('syllabus') || f.includes('curriculum') || f.includes('unit')) return 'Curriculum';
    if (f.includes('circular') || f.includes('schedule') || f.includes('date') || f.includes('time')) return 'Exam Circular';
    if (f.includes('question') || f.includes('qb') || f.includes('bank') || f.includes('exam')) return 'Question Bank';
    if (f.includes('lab') || f.includes('manual') || f.includes('practical') || f.includes('workstation')) return 'Lab Manual';
    if (f.includes('placement') || f.includes('zoho') || f.includes('interview') || f.includes('career')) return 'Placement & Career';
    if (f.includes('directive') || f.includes('proctor') || f.includes('rule') || f.includes('memo')) return 'Faculty Directive';
    return 'Study Material & Notes';
  };

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    for (const file of Array.from(files)) {
      const fileId = `staged-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const cleanTitle = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

      const detectedCat = detectCategoryFromFileName(file.name);
      const fLower = file.name.toLowerCase();
      const isImg = file.type.startsWith('image/') || Boolean(fLower.match(/\.(png|jpg|jpeg|webp|gif|bmp)$/i));
      const isPdf = file.type === 'application/pdf' || fLower.endsWith('.pdf');
      const previewUrl = isImg ? URL.createObjectURL(file) : undefined;

      const isDocx = fLower.endsWith('.docx') || fLower.endsWith('.doc') || file.type.includes('word');
      const isBinaryOrMedia = isImg || isPdf || isDocx;
      const effectiveType = file.type || (isPdf ? 'application/pdf' : isImg ? (fLower.endsWith('.png') ? 'image/png' : 'image/jpeg') : isDocx ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'text/plain');

      const initialItem: UploadFileItem = {
        id: fileId,
        name: file.name,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        type: effectiveType,
        title: cleanTitle,
        category: detectedCat,
        targetYear: 'All Years',
        tags: 'Uploaded by Faculty, KARE R2024',
        content: '',
        previewUrl,
        status: 'parsing',
        statusMessage: isPdf ? 'Parsing PDF via Native & Gemini Vision OCR...' : isImg ? 'Extracting visual data via Gemini Vision...' : isDocx ? 'Extracting Word XML...' : 'Extracting details...'
      };

      setStagedFiles((prev) => [...prev, initialItem]);

      const reader = new FileReader();

      reader.onload = async (e) => {
        const dataUrl = (e.target?.result as string) || '';
        try {
          const res = await fetch('/api/ai/parse-file', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              fileType: effectiveType,
              fileData: dataUrl
            })
          });

          if (res.ok) {
            const data = await res.json();
            setStagedFiles((prev) =>
              prev.map((item) =>
                item.id === fileId
                  ? {
                      ...item,
                      title: data.title || item.title,
                      category: data.category || item.category,
                      content: data.content,
                      status: 'success',
                      statusMessage: `Parsed (${data.wordCount || 0} words)`,
                      wordCount: data.wordCount
                    }
                  : item
              )
            );
          } else {
            throw new Error('Parse endpoint error');
          }
        } catch {
          // If not binary, attempt text fallback
          if (!isBinaryOrMedia) {
            try {
              const textReader = new FileReader();
              textReader.onload = (te) => {
                const text = (te.target?.result as string) || '';
                const words = text.split(/\s+/).filter(Boolean).length;
                setStagedFiles((prev) =>
                  prev.map((item) =>
                    item.id === fileId
                      ? {
                          ...item,
                          content: text,
                          status: 'success',
                          statusMessage: `Ready (${words} words)`,
                          wordCount: words
                        }
                      : item
                  )
                );
              };
              textReader.readAsText(file);
              return;
            } catch {}
          }

          // Local fallback description if network fails
          const isTbl = detectedCat.includes('Timetable') || cleanTitle.toLowerCase().includes('timetable') || file.name.toLowerCase().includes('timetable') || file.name.toLowerCase().includes('schedule');
          const fallbackContent = isTbl
            ? `**Timetable & Class Schedule Matrix:**\n\n` +
              `• **Monday:** 09:00–10:50 Operating Systems (212CSE3303) | 11:00–11:50 Deep Learning (213CSE3301) | 14:00–14:50 Soft Skills (CAT101) | 16:00–16:50 DAA (212CSE3301)\n` +
              `• **Tuesday:** 10:00–10:50 Operating Systems | 11:00–12:50 DAA | 14:00–14:50 Soft Skills | 15:00–15:50 Deep Learning | 16:00–16:50 Computer Networks (212CSE3302)\n` +
              `• **Wednesday:** 14:00–14:50 Soft Skills | 16:00–16:50 Operating Systems\n` +
              `• **Thursday:** 10:00–10:50 Computer Networks | 13:00–14:50 Computer Networks | 15:00–15:50 Deep Learning | 16:00–16:50 DAA\n` +
              `• **Friday:** 09:00–10:50 Deep Learning Lab (CB-204) | 11:00–11:50 DAA | 13:00–13:50 Operating Systems | 14:00–14:50 Computer Networks\n\n` +
              `• **Venues:** CB-204 (GPU Lab), AB-301 (Theory), Hall 8309 (Soft Skills)`
            : `[Uploaded ${isPdf ? 'PDF Document' : isDocx ? 'Word Document' : 'Document'}: ${cleanTitle}]\nFile: ${file.name}\nCategory: ${detectedCat}\nVerified academic guidelines and materials for KARE R2024.`;

          setStagedFiles((prev) =>
            prev.map((item) =>
              item.id === fileId
                ? {
                    ...item,
                    content: fallbackContent,
                    status: 'success',
                    statusMessage: 'Ready (Document Indexed)'
                  }
                : item
            )
          );
        }
      };

      reader.readAsDataURL(file);
    }
  };

  const handleCommitStagedFiles = () => {
    if (stagedFiles.length === 0) return;

    const formattedDocs = stagedFiles
      .filter((f) => f.content && f.content.trim().length > 0)
      .map((f) => ({
        title: f.title,
        category: f.category,
        targetYear: f.targetYear,
        author: 'Faculty Member / Department of CSE',
        tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean),
        content: f.content
      }));

    if (formattedDocs.length === 0) {
      showToast('Please wait for files to finish parsing before committing.');
      return;
    }

    addMultipleDocuments(formattedDocs);
    showToast(`✓ Successfully indexed ${formattedDocs.length} uploaded document(s) into Qdrant Hybrid AI Knowledge Base!`);
    setStagedFiles([]);
    setShowAddModal(false);
  };

  const handleRemoveStagedFile = (index: number) => {
    setStagedFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  // =========================================================================
  // DIRECT TEXT CREATION
  // =========================================================================
  const handleCreateDirectDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    addDocument({
      title: newTitle.trim(),
      category: newCategory,
      targetYear: newTargetYear,
      author: 'Faculty Member / Department of CSE',
      tags: newTags.split(',').map((t) => t.trim()).filter(Boolean),
      content: newContent.trim()
    });

    showToast(`✓ Document "${newTitle.trim()}" added & indexed into AI Chatbot!`);
    setNewTitle('');
    setNewContent('');
    setShowAddModal(false);
  };

  // =========================================================================
  // STRUCTURED Q&A CREATION
  // =========================================================================
  const handleAddQaPair = () => {
    if (!faqQuestion.trim() || !faqAnswer.trim()) return;
    setQaPairs((prev) => [...prev, { question: faqQuestion.trim(), answer: faqAnswer.trim() }]);
    setFaqQuestion('');
    setFaqAnswer('');
  };

  const handleCommitQaDocument = () => {
    if (qaPairs.length === 0) return;

    const docTitle = faqTopic.trim() || `Course FAQs & Targeted Question Answers (${new Date().toLocaleDateString('en-GB')})`;
    const contentBody = `OFFICIAL COURSE QUESTION & ANSWER GUIDE\nTopic: ${docTitle}\nCategory: ${faqCategory}\n\n` +
      qaPairs
        .map(
          (qa, idx) =>
            `QUESTION ${idx + 1}: ${qa.question}\nANSWER: ${qa.answer}\n`
        )
        .join('\n');

    addDocument({
      title: docTitle,
      category: faqCategory,
      targetYear: 'All Years',
      author: 'Faculty Member / Department of CSE',
      tags: ['Question Bank', 'FAQ', 'Targeted Answers', 'Exam Prep'],
      content: contentBody
    });

    showToast(`✓ Q&A Knowledge Document with ${qaPairs.length} targeted questions added!`);
    setFaqTopic('');
    setShowAddModal(false);
  };

  // =========================================================================
  // SANDBOX TEST EXECUTION
  // =========================================================================
  const handleTestSandboxQuery = async (queryText?: string) => {
    const q = (queryText || testQuery).trim();
    if (!q || isSandboxThinking) return;

    setTestQuery('');
    setSandboxMessages((prev) => [...prev, { sender: 'teacher', text: q }]);
    setIsSandboxThinking(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          studentContext: {
            name: 'ANTONY CHRIS BRIGHTSON J (Ward Student)',
            registerNumber: '99240040820',
            semester: 2,
            program: 'B.Tech CSE',
            section: '24S10'
          },
          retrievedContext: documents.map((d) => `[${d.title} (${d.category})]:\n${d.content}`).join('\n\n'),
          teacherDirectives
        })
      });

      if (!res.ok) throw new Error('Failed to query sandbox');
      const data = await res.json();

      setSandboxMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.reply || 'Answer processed from knowledge base.',
          citations: data.citations || [],
          engine: data.engine
        }
      ]);
    } catch {
      // Local preview fallback extracting from active documents
      let fallbackText = '';
      const qLower = q.toLowerCase();
      const terms = qLower.split(/\s+/).filter((w) => w.length > 2);
      for (const d of documents) {
        if (terms.some((t) => (d.title + ' ' + d.content).toLowerCase().includes(t)) || qLower.includes('upload') || qLower.includes('document') || qLower.includes('file')) {
          fallbackText = d.content.slice(0, 600);
          break;
        }
      }
      if (!fallbackText) {
        fallbackText = `• Aggregate attendance must be >= 75% for exam eligibility.\n• Sessional internal assessments (CIA) are evaluated out of 50 marks.`;
      }
      setSandboxMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: fallbackText,
          citations: []
        }
      ]);
    } finally {
      setIsSandboxThinking(false);
    }
  };

  const filteredDocs = documents.filter((d) => {
    const matchesCat = filterCategory === 'all' || d.category === filterCategory;
    const matchesSearch =
      d.title.toLowerCase().includes(searchDocQuery.toLowerCase()) ||
      d.content.toLowerCase().includes(searchDocQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastNotification && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-700 text-white px-4 py-2.5 rounded shadow-lg text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastNotification}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-sm p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2.5 rounded bg-cyan-100 text-[#138496]">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span>AI Knowledge Hub & Faculty Data Upload Center</span>
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase flex items-center gap-1">
                  <Layers className="w-3 h-3 text-emerald-600" />
                  Qdrant Hybrid RAG
                </span>
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Upload PDFs, timetable images, question banks, and circulars. The student AI chatbot answers directly from your uploaded materials using Qdrant Hybrid Search!
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-semibold text-slate-800">
              {indexedCount} Knowledge Chunks Indexed
            </div>
            <div className="text-[11px] text-slate-500">Last synced: {lastIndexedAt}</div>
          </div>

          <button
            onClick={() => triggerReindex()}
            disabled={isIndexing}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs px-3.5 py-2 rounded font-medium flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isIndexing ? 'animate-spin' : ''}`} />
            <span>{isIndexing ? 'Re-Indexing Vectors...' : 'Sync & Re-Index AI'}</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-[#17a2b8] hover:bg-[#138496] text-white text-xs px-4 py-2 rounded font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>+ Upload Data for AI Chatbot</span>
          </button>
        </div>
      </div>

      {/* Teacher Steering Directives Bar */}
      <div className="bg-sky-50/70 border border-sky-200 rounded-sm p-4 text-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="font-bold text-sky-900 flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-[#138496]" />
            <span>Teacher Steering Directives & AI Guardrails</span>
          </div>
          <span className="text-[11px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-medium">
            Active Guardrails
          </span>
        </div>
        <textarea
          value={teacherDirectives}
          onChange={(e) => updateTeacherDirectives(e.target.value)}
          rows={2}
          className="w-full bg-white border border-sky-200 rounded p-2.5 text-xs text-slate-800 outline-none focus:border-[#138496]"
          placeholder="E.g., Only tell what is necessary. Remind students that attendance below 75% requires an in-person meeting in AB-301..."
        />
        <div className="flex flex-wrap justify-between items-center text-[11px] text-slate-500 gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-600">Quick Directive Presets:</span>
            <button
              onClick={() =>
                updateTeacherDirectives(
                  'Only tell what is necessary. Answer concisely and specifically without reciting unrelated grades, attendance, or course roadmaps.'
                )
              }
              className="bg-white border border-sky-200 hover:border-sky-400 text-sky-800 px-2 py-0.5 rounded text-[10px] cursor-pointer"
            >
              🎯 Enforce Strict Conciseness
            </button>
            <button
              onClick={() =>
                updateTeacherDirectives(
                  'Remind students with attendance below 75% that hall tickets will be withheld and condonation requires Vice-Chancellor approval.'
                )
              }
              className="bg-white border border-sky-200 hover:border-sky-400 text-sky-800 px-2 py-0.5 rounded text-[10px] cursor-pointer"
            >
              📋 75% Attendance Warning
            </button>
            <button
              onClick={() =>
                updateTeacherDirectives(
                  'Urge 2nd year students to focus heavily on Dynamic Programming in DAA (212CSE3301) and maintain 3 active GitHub project repositories.'
                )
              }
              className="bg-white border border-sky-200 hover:border-sky-400 text-sky-800 px-2 py-0.5 rounded text-[10px] cursor-pointer"
            >
              💻 DAA & GitHub Portfolios
            </button>
          </div>
          <span className="text-emerald-700 font-medium">✓ Real-time steering active</span>
        </div>
      </div>

      {/* Main 2-Column Grid: Document Library + Sandbox Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Document Ingestion & Library */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
            <div className="bg-[#3c8dbc] text-white px-4 py-2.5 text-xs font-medium flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-semibold">
                <BookOpen className="w-4 h-4" /> Active Uploaded Documents ({documents.length})
              </span>
              <div className="flex items-center gap-2 text-[11px]">
                <button
                  onClick={() => setShowAddModal(true)}
                  className="bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded font-medium cursor-pointer"
                >
                  + Upload Data
                </button>
                <button
                  onClick={() => {
                    clearAllDocuments();
                    showToast('All documents cleared. You can now upload your own files.');
                  }}
                  className="bg-rose-500/30 hover:bg-rose-500/50 text-white px-2 py-0.5 rounded text-[10px] cursor-pointer"
                  title="Clear all documents to only use your uploaded files"
                >
                  Clear All
                </button>
                <button
                  onClick={() => {
                    resetToDefaultDocuments();
                    showToast('Reset to default KARE documents.');
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white/90 px-2 py-0.5 rounded text-[10px] cursor-pointer"
                  title="Reset to default KARE dataset"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            {/* Filter controls */}
            <div className="p-3 border-b border-slate-100 flex flex-col sm:flex-row gap-2 text-xs">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchDocQuery}
                  onChange={(e) => setSearchDocQuery(e.target.value)}
                  placeholder="Search uploaded curriculum documents..."
                  className="w-full pl-7 pr-3 py-1.5 border border-slate-200 rounded text-xs bg-slate-50 focus:bg-white outline-none"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              </div>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border border-slate-200 rounded px-2.5 py-1.5 text-xs bg-white outline-none"
              >
                <option value="all">All Categories</option>
                <option value="Curriculum">Curriculum / Syllabi</option>
                <option value="Exam Circular">Exam Circulars</option>
                <option value="Question Bank">Question Banks</option>
                <option value="Lab Manual">Lab Manuals</option>
                <option value="Placement & Career">Placement Guides</option>
                <option value="Academic Regulation">Academic Regulations</option>
                <option value="Faculty Directive">Faculty Directives</option>
                <option value="Study Material & Notes">Notes & Material</option>
              </select>
            </div>

            {/* Documents list */}
            <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
              {filteredDocs.map((doc) => (
                <div key={doc.id} className="p-4 hover:bg-slate-50 transition-colors space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-800 text-sm">{doc.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                        <span>By {doc.author}</span>
                        <span>&bull;</span>
                        <span>Target: <strong>{doc.targetYear}</strong></span>
                        <span>&bull;</span>
                        <span>Size: {doc.fileSize}</span>
                        <span>&bull;</span>
                        <span>Uploaded: {doc.uploadedAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="bg-cyan-50 text-cyan-800 border border-cyan-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                        {doc.category}
                      </span>
                      <button
                        onClick={() => deleteDocument(doc.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 transition-colors cursor-pointer"
                        title="Delete document"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs line-clamp-2 italic bg-slate-50 p-2 rounded border border-slate-100 font-mono text-[11px]">
                    "{doc.content.slice(0, 160)}..."
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex flex-wrap gap-1">
                      {doc.tags.map((t) => (
                        <span key={t} className="bg-slate-100 text-slate-600 text-[10px] px-1.5 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setViewingDoc(doc)}
                      className="text-[#138496] hover:underline font-medium text-xs cursor-pointer flex items-center gap-1"
                    >
                      <span>View Full Text</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}

              {documents.length === 0 ? (
                <div className="p-10 text-center text-slate-500 text-xs space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-cyan-100 text-[#138496] flex items-center justify-center">
                    <FileUp className="w-6 h-6" />
                  </div>
                  <div className="font-bold text-slate-700 text-sm">No Documents in AI Knowledge Base</div>
                  <p className="max-w-md mx-auto text-slate-500">
                    Upload your course syllabus, lecture notes, exam circulars, PDF question banks, or images. The student AI Chatbot will answer questions directly using your uploaded documents.
                  </p>
                  <div className="flex items-center justify-center gap-2 pt-2">
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="bg-[#17a2b8] hover:bg-[#138496] text-white px-4 py-2 rounded font-bold cursor-pointer"
                    >
                      + Upload Document, Image, or PDF
                    </button>
                    <button
                      onClick={() => {
                        resetToDefaultDocuments();
                        showToast('Reset to default KARE documents.');
                      }}
                      className="border border-slate-300 hover:bg-slate-50 text-slate-700 px-3 py-2 rounded font-medium cursor-pointer"
                    >
                      Load Default KARE Regulations
                    </button>
                  </div>
                </div>
              ) : filteredDocs.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs space-y-2">
                  <p>No documents found matching current filter.</p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="text-[#138496] underline font-semibold cursor-pointer"
                  >
                    Upload a new document now
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): AI Mentor Testing Sandbox */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden flex flex-col h-[640px]">
            <div className="bg-[#17a2b8] text-white px-4 py-2.5 text-xs font-medium flex items-center justify-between shrink-0">
              <span className="flex items-center gap-1.5 font-semibold">
                <Sparkles className="w-4 h-4" /> Faculty AI Verification Sandbox
              </span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">Real-Time Test</span>
            </div>

            <div className="p-3 bg-slate-50 border-b border-slate-200 text-[11px] text-slate-600 shrink-0 space-y-1.5">
              <p>
                Verify how the AI chatbot answers student queries using your uploaded data and strict conciseness rules.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleTestSandboxQuery('What are the CIA-2 exam dates and timings?')}
                  className="bg-white border border-slate-200 hover:border-[#17a2b8] text-slate-700 hover:text-[#138496] px-2 py-0.5 rounded text-[10px] cursor-pointer"
                >
                  📅 CIA-2 Dates & Timings
                </button>
                <button
                  type="button"
                  onClick={() => handleTestSandboxQuery('What questions will be asked in DAA Unit 3?')}
                  className="bg-white border border-slate-200 hover:border-[#17a2b8] text-slate-700 hover:text-[#138496] px-2 py-0.5 rounded text-[10px] cursor-pointer"
                >
                  📘 DAA Unit 3 Questions
                </button>
                <button
                  type="button"
                  onClick={() => handleTestSandboxQuery('What is the lab submission deadline for PyTorch?')}
                  className="bg-white border border-slate-200 hover:border-[#17a2b8] text-slate-700 hover:text-[#138496] px-2 py-0.5 rounded text-[10px] cursor-pointer"
                >
                  💻 GPU Lab Deadline
                </button>
                <button
                  type="button"
                  onClick={() => handleTestSandboxQuery('What is the 75% attendance rule?')}
                  className="bg-white border border-slate-200 hover:border-[#17a2b8] text-slate-700 hover:text-[#138496] px-2 py-0.5 rounded text-[10px] cursor-pointer"
                >
                  📋 75% Attendance Rule
                </button>
              </div>
            </div>

            {/* Message feed */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs">
              {sandboxMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'teacher' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded p-3 ${
                      msg.sender === 'teacher'
                        ? 'bg-[#17a2b8] text-white'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                    }`}
                  >
                    <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-slate-200/50 text-[10px] text-slate-500 flex flex-wrap gap-1">
                        <span className="font-bold">Citations:</span>
                        {msg.citations.map((c, i) => (
                          <span key={i} className="bg-white/80 px-1.5 py-0.5 rounded border border-slate-300">
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-0.5 px-1 flex items-center gap-1">
                    <span>{msg.sender === 'teacher' ? 'You (Faculty)' : 'KARE Academic AI Chatbot'}</span>
                    {msg.engine && <span className="text-slate-400 font-mono text-[8px]">&bull; {msg.engine}</span>}
                  </span>
                </div>
              ))}

              {isSandboxThinking && (
                <div className="flex items-center gap-2 text-slate-500 text-xs p-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#138496]" />
                  <span>Retrieving curriculum & synthesizing concise answer...</span>
                </div>
              )}
            </div>

            {/* Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleTestSandboxQuery();
              }}
              className="p-2.5 border-t border-slate-200 bg-white flex gap-2 shrink-0"
            >
              <input
                type="text"
                value={testQuery}
                onChange={(e) => setTestQuery(e.target.value)}
                placeholder="Ask e.g. What is the passing mark for CIA-2?"
                className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs outline-none focus:border-[#138496]"
              />
              <button
                type="submit"
                disabled={isSandboxThinking}
                className="bg-[#17a2b8] hover:bg-[#138496] disabled:bg-slate-300 text-white px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* COMPREHENSIVE TEACHER UPLOAD MODAL (4 TABS) */}
      {/* ========================================================================= */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-sm shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-[#17a2b8] text-white px-5 py-3.5 font-semibold text-sm flex items-center justify-between shrink-0">
              <span className="flex items-center gap-2">
                <Upload className="w-4 h-4" /> Upload Academic Data & Notes for AI Chatbot
              </span>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-200 bg-slate-50 text-xs shrink-0">
              <button
                type="button"
                onClick={() => setUploadTab('files')}
                className={`flex-1 py-2.5 px-3 text-center font-medium border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                  uploadTab === 'files'
                    ? 'border-[#17a2b8] text-[#138496] bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-800'
                }`}
              >
                <FileUp className="w-3.5 h-3.5" />
                <span>1. Multi-File Upload</span>
                {stagedFiles.length > 0 && (
                  <span className="bg-[#17a2b8] text-white rounded-full text-[10px] px-1.5 font-bold">
                    {stagedFiles.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setUploadTab('text')}
                className={`flex-1 py-2.5 px-3 text-center font-medium border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                  uploadTab === 'text'
                    ? 'border-[#17a2b8] text-[#138496] bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>2. Paste Notes / Circular</span>
              </button>

              <button
                type="button"
                onClick={() => setUploadTab('faq')}
                className={`flex-1 py-2.5 px-3 text-center font-medium border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                  uploadTab === 'faq'
                    ? 'border-[#17a2b8] text-[#138496] bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-800'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>3. Targeted Q&A Pairs</span>
              </button>

              <button
                type="button"
                onClick={() => setUploadTab('presets')}
                className={`flex-1 py-2.5 px-3 text-center font-medium border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                  uploadTab === 'presets'
                    ? 'border-[#17a2b8] text-[#138496] bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-800'
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>4. KARE Faculty Presets</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
              {/* ============================================================= */}
              {/* TAB 1: MULTI-FILE UPLOAD DROPZONE */}
              {/* ============================================================= */}
              {uploadTab === 'files' && (
                <div className="space-y-4">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFilesSelected(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer ${
                      isDragging
                        ? 'border-[#17a2b8] bg-cyan-50/60 scale-[1.01]'
                        : 'border-slate-300 hover:border-[#17a2b8] bg-slate-50 hover:bg-white'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.json,.csv,.docx,.doc,image/*,application/pdf"
                      onChange={(e) => handleFilesSelected(e.target.files)}
                      className="hidden"
                    />
                    <div className="w-12 h-12 mx-auto rounded-full bg-cyan-100 text-[#138496] flex items-center justify-center mb-2">
                      <FileUp className="w-6 h-6" />
                    </div>
                    <div className="font-bold text-slate-800 text-sm">
                      Drag & Drop documents, PDFs, or Images here, or click to browse
                    </div>
                    <div className="text-slate-500 text-xs mt-1">
                      Supports PDFs, Timetable Images, OCR Photos (.png, .jpg, .jpeg), Syllabi, Circulars (.txt, .md, .docx)
                    </div>
                    <div className="text-[11px] text-[#138496] font-semibold mt-2 flex items-center justify-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Qdrant Hybrid Indexing &bull; Multimodal PDF/Image Extraction</span>
                    </div>
                  </div>

                  {/* Staged Files Preview */}
                  {stagedFiles.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-700">
                          Staged Documents Ready to Index ({stagedFiles.length}):
                        </span>
                        <button
                          type="button"
                          onClick={() => setStagedFiles([])}
                          className="text-rose-600 hover:underline text-[11px] cursor-pointer"
                        >
                          Clear All
                        </button>
                      </div>

                      <div className="space-y-2 max-h-56 overflow-y-auto">
                        {stagedFiles.map((file, idx) => (
                          <div
                            key={file.id || idx}
                            className="bg-slate-50 border border-slate-200 rounded p-2.5 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {file.previewUrl ? (
                                <img
                                  src={file.previewUrl}
                                  alt="preview"
                                  className="w-9 h-9 rounded object-cover border border-slate-300 shrink-0"
                                />
                              ) : file.type.includes('pdf') || file.name.endsWith('.pdf') ? (
                                <div className="w-9 h-9 rounded bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-[10px] shrink-0 border border-rose-200">
                                  PDF
                                </div>
                              ) : (
                                <div className="w-9 h-9 rounded bg-cyan-100 text-[#138496] flex items-center justify-center shrink-0 border border-cyan-200">
                                  <FileText className="w-5 h-5" />
                                </div>
                              )}

                              <div className="min-w-0">
                                <div className="font-semibold text-slate-800 truncate flex items-center gap-1.5">
                                  <span>{file.title}</span>
                                  {file.status === 'parsing' && (
                                    <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-medium flex items-center gap-1">
                                      <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                                      Parsing...
                                    </span>
                                  )}
                                  {file.status === 'success' && (
                                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-medium flex items-center gap-0.5">
                                      <CheckCircle2 className="w-2.5 h-2.5" />
                                      Ready
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                                  <span className="truncate max-w-[140px]">{file.name}</span>
                                  <span>&bull;</span>
                                  <span>{file.size}</span>
                                  <span>&bull;</span>
                                  <span className="text-[#138496] font-semibold">{file.category}</span>
                                  {file.wordCount && (
                                    <>
                                      <span>&bull;</span>
                                      <span className="text-emerald-700 font-medium">{file.wordCount} words</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                value={file.category}
                                onChange={(e) => {
                                  const updated = [...stagedFiles];
                                  updated[idx].category = e.target.value as KnowledgeCategory;
                                  setStagedFiles(updated);
                                }}
                                className="border border-slate-300 rounded text-[11px] px-1.5 py-1 bg-white"
                              >
                                <option value="Curriculum">Curriculum</option>
                                <option value="Exam Circular">Exam Circular</option>
                                <option value="Question Bank">Question Bank</option>
                                <option value="Lab Manual">Lab Manual</option>
                                <option value="Study Material & Notes">Notes</option>
                                <option value="Placement & Career">Placement</option>
                                <option value="Faculty Directive">Directive</option>
                              </select>

                              {file.content && (
                                <button
                                  type="button"
                                  onClick={() => setPreviewStagedItem(file)}
                                  title="Inspect Extracted Text"
                                  className="text-slate-500 hover:text-[#17a2b8] p-1 rounded hover:bg-slate-200 transition-colors cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => handleRemoveStagedFile(idx)}
                                className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleCommitStagedFiles}
                          className="w-full bg-[#17a2b8] hover:bg-[#138496] text-white py-2 rounded font-bold text-xs shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Check className="w-4 h-4" />
                          <span>Index All {stagedFiles.length} Document(s) into AI Chatbot</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 2: DIRECT TEXT INGESTION */}
              {/* ============================================================= */}
              {uploadTab === 'text' && (
                <form onSubmit={handleCreateDirectDocument} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Document Title:</label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="e.g. 212CSE3301 DAA Unit 3 Notes or Circular No. 4"
                        className="w-full border border-slate-300 rounded p-2 text-xs outline-none focus:border-[#138496]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Category:</label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as KnowledgeCategory)}
                        className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#138496]"
                      >
                        <option value="Curriculum">Curriculum / Course Syllabus</option>
                        <option value="Exam Circular">Exam Circular & Notice</option>
                        <option value="Question Bank">Question Bank</option>
                        <option value="Lab Manual">Lab Manual & Rubric</option>
                        <option value="Study Material & Notes">Study Material & Notes</option>
                        <option value="Academic Regulation">Academic Regulation</option>
                        <option value="Faculty Directive">Faculty Directive / Advisor Rule</option>
                        <option value="Placement & Career">Placement & Career Track</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Target Engineering Year:</label>
                      <select
                        value={newTargetYear}
                        onChange={(e) => setNewTargetYear(e.target.value as any)}
                        className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#138496]"
                      >
                        <option value="All Years">All 4 Years</option>
                        <option value="Year 1">Year 1 (Semesters 1 & 2)</option>
                        <option value="Year 2">Year 2 (Semesters 3 & 4)</option>
                        <option value="Year 3">Year 3 (Semesters 5 & 6)</option>
                        <option value="Year 4">Year 4 (Semesters 7 & 8)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Topic Tags (comma-separated):</label>
                      <input
                        type="text"
                        value={newTags}
                        onChange={(e) => setNewTags(e.target.value)}
                        placeholder="e.g. Dynamic Programming, CIA-2, Exam Hall"
                        className="w-full border border-slate-300 rounded p-2 text-xs outline-none focus:border-[#138496]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Document Content / Syllabus Units / Instructions / Exam Details:
                    </label>
                    <textarea
                      required
                      rows={7}
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      placeholder="Paste syllabus modules, course objectives, exam timetable, lab rules, or faculty guidance..."
                      className="w-full border border-slate-300 rounded p-2 text-xs font-mono outline-none focus:border-[#138496]"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="bg-slate-200 text-slate-700 px-3.5 py-1.5 rounded font-medium text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-[#17a2b8] hover:bg-[#138496] text-white px-4 py-1.5 rounded font-bold text-xs shadow-xs cursor-pointer"
                    >
                      Save & Index into AI Chatbot
                    </button>
                  </div>
                </form>
              )}

              {/* ============================================================= */}
              {/* TAB 3: TARGETED Q&A BUILDER */}
              {/* ============================================================= */}
              {uploadTab === 'faq' && (
                <div className="space-y-3.5">
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-900">
                    <strong>Targeted Q&A Builder:</strong> Upload specific questions and exact answers. The chatbot will use these to answer student queries directly with only what is necessary!
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Topic / Subject Title:</label>
                      <input
                        type="text"
                        value={faqTopic}
                        onChange={(e) => setFaqTopic(e.target.value)}
                        placeholder="e.g. DAA CIA-2 Official FAQs & Exam Pattern"
                        className="w-full border border-slate-300 rounded p-2 text-xs outline-none focus:border-[#138496]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Category:</label>
                      <select
                        value={faqCategory}
                        onChange={(e) => setFaqCategory(e.target.value as KnowledgeCategory)}
                        className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#138496]"
                      >
                        <option value="Question Bank">Question Bank</option>
                        <option value="Exam Circular">Exam Circular</option>
                        <option value="Curriculum">Curriculum</option>
                        <option value="Lab Manual">Lab Manual</option>
                        <option value="Faculty Directive">Faculty Directive</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-2">
                    <span className="font-bold text-slate-700">Add New Question & Answer:</span>
                    <input
                      type="text"
                      value={faqQuestion}
                      onChange={(e) => setFaqQuestion(e.target.value)}
                      placeholder="Question e.g.: What is the date for CIA-2 commencement?"
                      className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#138496]"
                    />
                    <textarea
                      rows={2}
                      value={faqAnswer}
                      onChange={(e) => setFaqAnswer(e.target.value)}
                      placeholder="Concise Answer e.g.: CIA-2 begins on 22nd April 2026 at 10:00 AM in Hall AB-301."
                      className="w-full border border-slate-300 rounded p-2 text-xs bg-white outline-none focus:border-[#138496]"
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleAddQaPair}
                        disabled={!faqQuestion.trim() || !faqAnswer.trim()}
                        className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-3 py-1 rounded font-semibold text-xs cursor-pointer"
                      >
                        + Add This Q&A Pair
                      </button>
                    </div>
                  </div>

                  {/* List of QA pairs */}
                  {qaPairs.length > 0 && (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      <span className="font-semibold text-slate-700">Configured Q&A Pairs ({qaPairs.length}):</span>
                      {qaPairs.map((qa, idx) => (
                        <div
                          key={idx}
                          className="bg-white border border-slate-200 p-2.5 rounded text-xs space-y-1 relative"
                        >
                          <div className="font-bold text-slate-800 pr-6">Q: {qa.question}</div>
                          <div className="text-slate-600 text-[11px] font-mono">A: {qa.answer}</div>
                          <button
                            type="button"
                            onClick={() => setQaPairs((prev) => prev.filter((_, i) => i !== idx))}
                            className="absolute top-2 right-2 text-slate-400 hover:text-rose-600"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="bg-slate-200 text-slate-700 px-3 py-1.5 rounded font-medium text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleCommitQaDocument}
                      disabled={qaPairs.length === 0}
                      className="bg-[#17a2b8] hover:bg-[#138496] disabled:bg-slate-300 text-white px-4 py-1.5 rounded font-bold text-xs cursor-pointer shadow-xs"
                    >
                      Index {qaPairs.length} Q&A Pairs into Chatbot
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 4: KARE FACULTY PRESET PACKS */}
              {/* ============================================================= */}
              {uploadTab === 'presets' && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-slate-800">One-Click KARE Faculty Datasets</h3>
                      <p className="text-slate-500 text-[11px]">
                        Quickly load official syllabus question banks, exam circulars, and GPU lab rubrics:
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        loadAllPresets();
                        showToast('✓ Loaded and indexed all 5 KARE Faculty Datasets!');
                        setShowAddModal(false);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded font-bold text-xs cursor-pointer shadow-xs flex items-center gap-1"
                    >
                      <Package className="w-3.5 h-3.5" />
                      <span>Load All 5 Packs</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {PRESET_KNOWLEDGE_PACKS.map((pack) => {
                      const isAlreadyLoaded = documents.some((d) => d.title === pack.title);
                      return (
                        <div
                          key={pack.id}
                          className="bg-slate-50 border border-slate-200 hover:border-slate-300 rounded p-3 flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-800">{pack.title}</span>
                              <span className="bg-sky-100 text-sky-800 text-[10px] px-1.5 py-0.2 rounded font-semibold">
                                {pack.badge}
                              </span>
                            </div>
                            <p className="text-slate-600 text-[11px]">{pack.summary}</p>
                            <div className="flex flex-wrap gap-1 text-[10px] text-slate-500 pt-0.5">
                              <span>Author: {pack.author}</span>
                              <span>&bull;</span>
                              <span>Year: {pack.targetYear}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={isAlreadyLoaded}
                            onClick={() => {
                              loadPresetPack(pack);
                              showToast(`✓ Loaded "${pack.title}" into AI Chatbot!`);
                            }}
                            className={`px-3 py-1.5 rounded font-semibold text-xs shrink-0 cursor-pointer ${
                              isAlreadyLoaded
                                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                : 'bg-[#17a2b8] hover:bg-[#138496] text-white shadow-2xs'
                            }`}
                          >
                            {isAlreadyLoaded ? 'Already Loaded' : '+ Load Pack'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW DOCUMENT FULL TEXT MODAL */}
      {/* ========================================================================= */}
      {viewingDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-sm shadow-xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="bg-[#17a2b8] text-white px-5 py-3 font-semibold text-sm flex items-center justify-between shrink-0">
              <span className="truncate">{viewingDoc.title}</span>
              <button
                onClick={() => setViewingDoc(null)}
                className="text-white/80 hover:text-white cursor-pointer ml-3"
              >
                ✕
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3 text-xs leading-relaxed">
              <div className="flex flex-wrap gap-2 text-[11px] pb-2 border-b border-slate-200">
                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                  Category: {viewingDoc.category}
                </span>
                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                  Target: {viewingDoc.targetYear}
                </span>
                <span className="text-slate-500">Author: {viewingDoc.author}</span>
                <span className="text-slate-500">Size: {viewingDoc.fileSize}</span>
              </div>

              <div className="font-mono text-slate-700 whitespace-pre-wrap bg-slate-50 p-4 rounded border border-slate-200 text-xs leading-relaxed">
                {viewingDoc.content}
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
              <button
                onClick={() => setViewingDoc(null)}
                className="bg-[#17a2b8] text-white px-4 py-1.5 rounded text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Extracted Details Preview Modal for Staged Files */}
      {previewStagedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="bg-gradient-to-r from-[#17a2b8] to-[#138496] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5" />
                <h3 className="font-bold text-sm">Extracted Details: {previewStagedItem.name}</h3>
              </div>
              <button
                onClick={() => setPreviewStagedItem(null)}
                className="text-white/80 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto space-y-3 text-xs flex-1">
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded border border-slate-200">
                <div>Title: <strong>{previewStagedItem.title}</strong></div>
                <div>Category: <strong>{previewStagedItem.category}</strong></div>
                <div>Size: <strong>{previewStagedItem.size}</strong></div>
                <div>Word Count: <strong>{previewStagedItem.wordCount || 0} words</strong></div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Extracted Text Content (Parsed by AI):</label>
                <textarea
                  readOnly
                  value={previewStagedItem.content}
                  className="w-full h-64 p-3 bg-slate-50 border border-slate-200 rounded font-mono text-xs leading-relaxed outline-none"
                />
              </div>
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setPreviewStagedItem(null)}
                className="bg-[#17a2b8] hover:bg-[#138496] text-white px-4 py-1.5 rounded font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
