import React from 'react';
import { createRoot } from 'react-dom/client';
import { FileRouter } from './instinct-files';
import { App } from './App';
import { BackendProvider } from './backend';
import './style.css';
import './base.css';
createRoot(document.getElementById('root')!).render(<BackendProvider><FileRouter><App /></FileRouter></BackendProvider>);
