import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { NotificationProvider } from './context/NotificationContext';
import { AcademicDataProvider } from './context/AcademicDataContext';
import { AiKnowledgeProvider } from './context/AiKnowledgeContext';

createRoot(document.getElementById('root')!).render(
  <NotificationProvider>
    <AcademicDataProvider>
      <AiKnowledgeProvider>
        <App />
      </AiKnowledgeProvider>
    </AcademicDataProvider>
  </NotificationProvider>
);
