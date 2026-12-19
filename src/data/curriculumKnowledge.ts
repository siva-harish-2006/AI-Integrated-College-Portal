export type KnowledgeCategory =
  | 'Curriculum'
  | 'Academic Regulation'
  | 'Faculty Directive'
  | '4-Year Roadmap'
  | 'Placement & Career'
  | 'Study Material & Notes'
  | 'Question Bank'
  | 'Exam Circular'
  | 'Lab Manual'
  | 'Timetable & Class Schedule'
  | 'Visual Reference & Timetable';

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: KnowledgeCategory;
  targetYear: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'All Years';
  author: string;
  uploadedAt: string;
  fileSize: string;
  tags: string[];
  content: string;
}

export const INITIAL_KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  {
    id: 'kare-doc-r2024-regs',
    title: 'KARE R2024 Autonomous Academic Regulations Handbook',
    category: 'Academic Regulation',
    targetYear: 'All Years',
    author: 'Office of Dean Academics & Controller of Examinations',
    uploadedAt: '01-Aug-2024',
    fileSize: '420 KB',
    tags: ['Regulations', 'Attendance 75%', 'Grading Scale', 'Arrears', 'Condonation'],
    content: `Kalasalingam Academy of Research and Education (Deemed to be University)
R2024 Autonomous Curriculum & Examination Regulations

1. ATTENDANCE REQUIREMENTS:
- A minimum of 75% attendance in aggregate across all registered courses (Theory, Practical, and Integrated) is mandatory to be eligible to appear for the End Semester Examinations.
- Condonation of shortage of attendance between 65% and 74.9% may be granted by the Vice-Chancellor on genuine medical grounds (accompanied by authorized hospital certificate) or official On-Duty (OD) representation for university sports/hackathons/conferences.
- Students with attendance below 65% are strictly detained and must re-register for the course in a subsequent semester (Redo course).

2. EVALUATION & MARKS BREAKDOWN:
- Continuous Internal Assessment (CIA): 50 Marks (Sessional I - 50 scaled, Sessional II - 50 scaled, Model Exam - 100 scaled, Assignments/Quizzes - 10).
- End Semester Examination (ESE): 50 Marks (100 Marks scaled down to 50).
- Total: 100 Marks. Passing minimum: 45% in End Semester and 50% aggregate (CIA + ESE).

3. LETTER GRADING SYSTEM & GRADE POINTS:
- Grade O (Outstanding): 90-100 (Grade Point 10)
- Grade A+ (Excellent): 80-89 (Grade Point 9)
- Grade A (Very Good): 70-79 (Grade Point 8)
- Grade B+ (Good): 60-69 (Grade Point 7)
- Grade B (Above Average): 50-59 (Grade Point 6)
- Grade C (Average): 45-49 (Grade Point 5)
- Grade P (Pass): 40-44 (Grade Point 4)
- Grade RA (Reappear): < 40 in ESE or < 50 aggregate (Grade Point 0)

4. ARREAR & BACKLOG POLICY:
- Students with RA grades can apply for Arrear Registration in subsequent regular or supplementary examination cycles.
- Maximum permitted course registrations per semester under FFCS: 28 credits.`
  },
  {
    id: 'kare-doc-cse-roadmap-4yr',
    title: '4-Year B.Tech CSE Comprehensive Academic & Placement Master Roadmap',
    category: '4-Year Roadmap',
    targetYear: 'All Years',
    author: 'Department of CSE & Training and Placement Cell',
    uploadedAt: '15-Aug-2024',
    fileSize: '680 KB',
    tags: ['4-Year Plan', 'CSE Roadmap', 'Internships', 'Placements', 'GATE'],
    content: `B.Tech Computer Science & Engineering — 4-Year Journey & Career Success Blueprint

YEAR 1 (SEMESTER 1 & 2): FOUNDATION & ADAPTATION
- Academic Focus: Master C Programming, Python, Engineering Mathematics (Calculus, Linear Algebra), and digital logic.
- Mindset: Target maintaining SGPA >= 8.5 early to build a strong CGPA foundation.
- Key Actions: Solve at least 100 problems on HackerRank/LeetCode (Arrays, Strings, Pointers).
- Activities: Join ACM or IEEE student chapter; participate in College-level ideathons.
- Attendance: Build a habit of 90%+ attendance so sudden medical leaves do not drop you below 75%.

YEAR 2 (SEMESTER 3 & 4): CORE COMPUTER SCIENCE COMPETENCE
- Academic Focus: Data Structures and Algorithms (212CSE3301), Operating Systems (212CSE3303), Computer Networks (212CSE3302), DBMS.
- Development: Full Stack Web Development (React, Node.js, PostgreSQL/MongoDB). Build 2 end-to-end full stack projects with live deployment.
- Competitive Programming: Master Stacks, Queues, Trees, Graphs, Dynamic Programming.
- Hackathons: Compete in Smart India Hackathon (SIH) internal and national rounds.
- Electives: Plan minor specializations (AI/Data Science or Cloud Systems).

YEAR 3 (SEMESTER 5 & 6): SPECIALIZATION & INDUSTRY INTERNSHIPS
- Academic Focus: Deep Learning (213CSE3301), Cloud Computing & DevOps, Cryptography and Network Security.
- Certifications: Complete at least one 12-week NPTEL/SWAYAM certification (e.g. Cloud Computing IIT Kharagpur) for credit transfer.
- Internships: Mandatory 6-8 week summer internship between Sem 6 and 7 (Target recruiters: Zoho Corporation, L&T Technology Services, Wipro, Bosch, Infosys).
- Placement Prep: Daily practice of quantitative aptitude, logical reasoning, and data structure coding rounds.

YEAR 4 (SEMESTER 7 & 8): CAPSTONE PROJECT & CAMPUS PLACEMENTS
- Academic Focus: Capstone Final Year Project with IEEE standard conference/journal publication.
- Placements: On-campus placement drives (Super Dream > 10 LPA, Dream 6-10 LPA, Core IT 4-6 LPA).
- System Design: Study Low-Level Design (LLD) and High-Level Design (HLD) for product company technical interviews.
- Higher Studies: Appear for GATE exam in February or GRE/IELTS for MS abroad.`
  },
  {
    id: 'kare-doc-212cse3301-daa',
    title: '212CSE3301 — Design and Analysis of Algorithms Course Syllabus & Guidelines',
    category: 'Curriculum',
    targetYear: 'Year 2',
    author: 'Course Coordinator: Mrs. J. Benita & Department Faculty',
    uploadedAt: '01-Sep-2024',
    fileSize: '340 KB',
    tags: ['212CSE3301', 'Algorithms', 'DAA', 'Unit 1-5', 'Lab Manual'],
    content: `Course Code: 212CSE3301 | Title: Design and Analysis of Algorithms | Credits: 4.0

UNIT I: ALGORITHM ANALYSIS & ASYMPTOTIC NOTATIONS
- Mathematical foundations, Growth of Functions, Asymptotic notations (Big-O, Omega, Theta, Little-o).
- Recurrence relations: Substitution method, Recursion-tree method, and Master Theorem.

UNIT II: DIVIDE AND CONQUER & GREEDY APPROACH
- Divide and conquer: Merge Sort, Quick Sort analysis, Strassen's matrix multiplication.
- Greedy strategy: Fractional Knapsack, Huffman coding, Activity selection, Dijkstra's algorithm.

UNIT III: DYNAMIC PROGRAMMING
- Elements of Dynamic Programming, Optimal Substructure, Overlapping Subproblems.
- 0/1 Knapsack, Longest Common Subsequence (LCS), Matrix Chain Multiplication, Bellman-Ford algorithm.

UNIT IV: BACKTRACKING & BRANCH AND BOUND
- N-Queens problem, Subset Sum problem, Graph Coloring, Hamiltonian Cycle.
- Branch and bound: 0/1 Knapsack using Branch and Bound, Travelling Salesperson Problem (TSP).

UNIT V: NP-COMPLETENESS & ADVANCED TOPICS
- Tractable and Intractable problems, P, NP, NP-Complete, and NP-Hard class problems. Cook's Theorem.

EVALUATION RUBRIC:
- CIA-1 (Unit I & II), CIA-2 (Unit III & IV), Model Exam (All Units).
- Mandatory lab component: Implement all algorithms in C++ or Java with time complexity benchmarking.`
  },
  {
    id: 'kare-doc-213cse3301-dl',
    title: '213CSE3301 — Deep Learning & Neural Networks Syllabus and Lab Rubrics',
    category: 'Curriculum',
    targetYear: 'Year 2',
    author: 'Course Coordinator: Mr. R. Mari Selvan',
    uploadedAt: '10-Sep-2024',
    fileSize: '380 KB',
    tags: ['213CSE3301', 'Deep Learning', 'PyTorch', 'CNN', 'RNN'],
    content: `Course Code: 213CSE3301 | Title: Deep Learning | Credits: 3.0 (Integrated Course)

UNIT I: MACHINE LEARNING FOUNDATIONS & MULTILAYER PERCEPTRON
- Linear regression, Logistic regression, Cost functions, Gradient descent and backpropagation.
- Activation functions: Sigmoid, Tanh, ReLU, Leaky ReLU, Softmax. Overfitting and regularization (Dropout, L1/L2).

UNIT II: CONVOLUTIONAL NEURAL NETWORKS (CNN)
- Convolution operations, Stride, Padding, Pooling layers.
- Classic Architectures: LeNet-5, AlexNet, VGG-16, ResNet skip connections. Computer vision applications.

UNIT III: RECURRENT NEURAL NETWORKS (RNN) & SEQUENCE MODELING
- Vanilla RNNs, Exploding and Vanishing gradients. Long Short-Term Memory (LSTM) and Gated Recurrent Units (GRU).
- Bidirectional RNNs and Seq2Seq architectures.

UNIT IV: ATTENTION MECHANISMS & TRANSFORMERS
- Scaled Dot-Product Attention, Multi-Head Attention, Positional Encoding, Transformer Encoder-Decoder (BERT, GPT intro).

GPU SUPERCOMPUTING LAB GUIDELINES:
- Environment: Python 3.10+, PyTorch 2.0, CUDA Workstations in GPU Supercomputing Lab.
- Mandatory Capstone Mini-Project: Train a vision or NLP model on real Kaggle datasets.`
  },
  {
    id: 'kare-doc-faculty-directives',
    title: 'Faculty Proctor & Section Advisor Directives (Section 24S10 - CSE)',
    category: 'Faculty Directive',
    targetYear: 'All Years',
    author: 'Section Advisor & Department Proctor (Section 24S10)',
    uploadedAt: '20-Sep-2024',
    fileSize: '210 KB',
    tags: ['Proctor Rules', '24S10', 'Counseling', 'NPTEL Advice', 'Ward Instructions'],
    content: `Directives from Section Advisor for Batch 2024 CSE (Section 24S10):

1. ATTENDANCE MONITORING:
- Any student dropping below 80% will receive a first internal SMS alert to parents.
- Below 75% requires a mandatory in-person parent proctor meeting before Hall Ticket authorization.
- On-Duty (OD) forms for events must be submitted within 48 hours of completing the activity.

2. ACADEMIC ADVICE ON BACKLOGS & ARREARS:
- Arrear exams should never be postponed. Clear them in the immediate upcoming semester.
- Attend remedial weekend tutorial sessions conducted in AB-301 for Mathematics and Data Structures.

3. SKILL BUILDING DIRECTIVES:
- Every student in 24S10 must maintain an active GitHub profile with at least 3 genuine project repositories.
- All students are strongly advised to complete the NPTEL Cloud Computing or Machine Learning course for credit transfer.
- For internship inquiries with Zoho or TCS, students must achieve minimum 75% in Data Structures and Algorithms internal tests.`
  }
];

export interface PresetKnowledgePack {
  id: string;
  badge: string;
  title: string;
  category: KnowledgeCategory;
  targetYear: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'All Years';
  author: string;
  tags: string[];
  summary: string;
  content: string;
}

export const PRESET_KNOWLEDGE_PACKS: PresetKnowledgePack[] = [
  {
    id: 'pack-daa-unit3-qb',
    badge: 'Question Bank',
    title: '212CSE3301 — DAA Unit 3 Question Bank & Dynamic Programming Notes',
    category: 'Question Bank',
    targetYear: 'Year 2',
    author: 'Course Instructors (Department of CSE)',
    tags: ['DAA', 'Unit 3', 'Dynamic Programming', '0/1 Knapsack', 'LCS', 'CIA-2 Prep'],
    summary: 'Essential question bank and concise revision notes on Dynamic Programming, optimal substructure, 0/1 knapsack, and LCS.',
    content: `212CSE3301 — Design and Analysis of Algorithms
UNIT 3: DYNAMIC PROGRAMMING QUESTION BANK & REVISION NOTES

1. CORE DEFINITION:
- Dynamic Programming solves problems with overlapping subproblems and optimal substructure by storing intermediate solutions (memoization or tabulation).
- Contrast with Greedy: Greedy makes irrevocable local optimal choices; DP explores subproblems to guarantee global optimality.

2. TOP 5 HIGH-FREQUENCY EXAM QUESTIONS FOR CIA-2 & MODEL EXAMS:
Q1: Explain 0/1 Knapsack Problem with recurrence relation and 2D DP table construction.
- Recurrence: V[i, w] = max(V[i-1, w], V[i-1, w - w_i] + v_i) when w_i <= w. Time complexity: O(n * W).
Q2: Longest Common Subsequence (LCS).
- Given sequences X and Y, if X[i] == Y[j], L[i,j] = 1 + L[i-1, j-1]; else max(L[i-1, j], L[i, j-1]). Time: O(m * n).
Q3: Matrix Chain Multiplication (MCM).
- Finding the most efficient parenthesization to minimize scalar multiplications. Recurrence: m[i,j] = min { m[i,k] + m[k+1, j] + p_{i-1}*p_k*p_j } for i <= k < j.
Q4: Bellman-Ford Shortest Path Algorithm.
- Solves single-source shortest path with negative edge weights and detects negative weight cycles. Time: O(V * E).
Q5: Difference between Memoization (Top-Down) and Tabulation (Bottom-Up).

3. LAB EXPERIMENTS FOR UNIT 3:
- Ex 7: Implement 0/1 Knapsack using dynamic programming in C++/Java.
- Ex 8: Implement Longest Common Subsequence and reconstruct the sequence string.`
  },
  {
    id: 'pack-cia2-schedule-circular',
    badge: 'Exam Circular',
    title: 'KARE R2024 CIA-2 Sessional Examination Schedule & Hall Ticket Rules',
    category: 'Exam Circular',
    targetYear: 'All Years',
    author: 'Office of Controller of Examinations (CoE)',
    tags: ['CIA-2', 'Dates', 'Timings', 'Hall Ticket', 'Exam Hall Rules', '75% Cutoff'],
    summary: 'Official notification on CIA-2 dates, daily timings, reporting time, seating allotment, and attendance cutoff.',
    content: `KALASALINGAM ACADEMY OF RESEARCH AND EDUCATION
CIRCULAR / CoE / CIA-2 / 2026

Sub: Schedule & Instructions for Continuous Internal Assessment - II (CIA-2)

1. EXAMINATION DATES & TIMINGS:
- Commencement Date: 22nd April 2026.
- Conclusion Date: 28th April 2026.
- Session Timing: Forenoon Session only: 10:00 AM to 11:30 AM (Duration: 90 Minutes).
- Reporting Time: Students must report to the allocated exam hall by 9:45 AM. Entry will strictly close at 10:05 AM.

2. VENUES & SEATING ALLOTMENT:
- Section 24S10: Hall AB-301 and AB-302 (Academic Block, 3rd Floor).
- Seating chart will be displayed on the department notice board 30 minutes before each exam.

3. HALL TICKET & ATTENDANCE ELIGIBILITY:
- Hall Tickets will only be downloaded/authorized for students maintaining aggregate attendance >= 75% as of 18th April 2026.
- Students with attendance between 65% and 74.9% must submit their approved Medical Condonation order signed by Section Advisor and HoD before 19th April.

4. CALCULATORS & GADGETS:
- Programmable calculators and smartwatches are strictly prohibited in the exam hall. Only non-programmable scientific calculators (Casio fx-991MS / fx-991EX) are permitted for engineering papers.`
  },
  {
    id: 'pack-gpu-lab-guidelines',
    badge: 'Lab Manual',
    title: 'CSE GPU Supercomputing Lab Manual & PyTorch Guidelines (213CSE3301)',
    category: 'Lab Manual',
    targetYear: 'Year 2',
    author: 'Mr. R. Mari Selvan (Course Coordinator)',
    tags: ['GPU Lab', 'PyTorch', 'CUDA Workstations', 'Deep Learning', 'Lab Rubric'],
    summary: 'Hardware allocation, lab rules, CUDA workstation login, and assignment submission guidelines for Deep Learning.',
    content: `KARE DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING
GPU SUPERCOMPUTING LAB GUIDELINES — COURSE 213CSE3301 (DEEP LEARNING)

1. LAB LOCATION & HARDWARE SPECS:
- Venue: Room CB-204, Computer Block, 2nd Floor.
- Workstations: 40 Dedicated High-Performance Nodes with NVIDIA RTX 4080 (16GB VRAM) and Intel Core i9 processors.
- Operating System: Ubuntu 22.04 LTS with PyTorch 2.2, torchvision, CUDA 12.1 pre-configured.

2. LAB SCHEDULE FOR SECTION 24S10:
- Practical Batch A: Tuesdays 1:30 PM - 3:30 PM.
- Practical Batch B: Thursdays 1:30 PM - 3:30 PM.

3. SUBMISSION RUBRIC (50 MARKS TOTAL):
- Code Implementation & Correctness: 20 Marks.
- Loss/Accuracy Curve Convergence & Benchmark: 10 Marks.
- Viva Voce & Understanding of Backpropagation: 10 Marks.
- Timely Record Submission on Git: 10 Marks.

4. DEADLINE POLICY:
- Weekly lab exercises must be committed to the student's personal department GitLab repository by Friday 5:00 PM. Late submissions incur a 2-mark deduction per day.`
  },
  {
    id: 'pack-zoho-placement-syllabus',
    badge: 'Placement Guide',
    title: 'Zoho Corporation & Product Company Placement Test Syllabus & Roadmap',
    category: 'Placement & Career',
    targetYear: 'All Years',
    author: 'KARE Training and Placement Cell',
    tags: ['Zoho', 'Placements', 'Coding Round', 'Aptitude', 'Super Dream'],
    summary: 'Comprehensive hiring rounds, eligibility criteria, question breakdown, and preparation steps for Zoho campus drives.',
    content: `KARE TRAINING & PLACEMENT CELL
CAMPUS DRIVE BLUEPRINT: ZOHO CORPORATION (SOFTWARE DEVELOPMENT ENGINEER)

1. ELIGIBILITY CRITERIA:
- Minimum CGPA: 7.50 across all completed semesters.
- Standing Arrears: Zero (0) active backlogs at the time of drive registration.
- History of Arrears: Up to 2 cleared arrears permitted.

2. RECRUITMENT ROUNDS BREAKDOWN:
- Round 1: General Aptitude & C/Java Output Tracing (25 Questions, 60 Minutes). Focus on pointers, bitwise operators, operator precedence, loops, and basic math.
- Round 2: Basic Programming Round (5 Questions, 90 Minutes). String manipulation, matrix spiral traversal, pattern printing, array sorting without built-in libraries.
- Round 3: Advanced Programming Round (2 Complex Problems, 2.5 Hours). Dynamic Programming, Backtracking (N-Queens or Sudoku solver), Railway Reservation System, or Game design (Tic-Tac-Toe / Snake).
- Round 4: Technical Face-to-Face Interview. Data structure internals, OOP principles, and deep questioning on your resume projects.
- Round 5: HR Interview. Cultural fit, communication, and commitment.

3. SALARY PACKAGES:
- SDE Role: 6.5 LPA to 8.5 LPA.
- Product Developer (Super Dream): 10.0 LPA to 14.0 LPA.`
  },
  {
    id: 'pack-24s10-remedial-circular',
    badge: 'Faculty Notice',
    title: 'Section 24S10 Weekly Circular: Remedial Classes & Counseling Schedule',
    category: 'Faculty Directive',
    targetYear: 'Year 1',
    author: 'Faculty Proctor & Section Advisor (Section 24S10)',
    tags: ['24S10', 'Remedial Classes', 'Counseling', 'AB-301'],
    summary: 'Schedule for weekend remedial classes in DAA and Engineering Math, plus proctor counseling timings.',
    content: `MEMORANDUM TO STUDENTS OF SECTION 24S10 (BATCH 2024)
From: Section Advisor & Proctor
Office: Academic Block, Room AB-301

1. REMEDIAL & DOUBT-CLEARING TUTORIAL SESSIONS:
- Day: Every Saturday morning.
- Time: 9:30 AM to 11:30 AM.
- Subjects: Design and Analysis of Algorithms (DAA) and Linear Algebra.
- Venue: Room AB-301. Attendance will be recorded and added to cumulative tutorial hours.

2. PROCTOR COUNSELING & ONE-ON-ONE MENTORING:
- Timings: Tuesday & Thursday afternoons, 3:30 PM to 4:45 PM.
- Students can discuss elective selection, internal test performance, hostel concerns, or hackathon project guidance.

3. ON-DUTY (OD) FORM SUBMISSION DEADLINE:
- All OD applications for college events or medical certificates must be countersigned and submitted within 48 hours of return to campus. Forms submitted after 48 hours will NOT be forwarded for condonation consideration.`
  }
];
