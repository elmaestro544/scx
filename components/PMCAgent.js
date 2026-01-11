
import React, { useState, useRef } from 'react';
import { i18n, PLANNING_STANDARDS, Language, AI_PROVIDERS } from '../constants.js';
import * as apiService from '../services/geminiService.js';
import { Spinner, CopyIcon, UploadIcon, CheckIcon, FocusIcon, PrintIcon, Logo, SettingsIcon, TrashIcon } from './Shared.js';
import ReportDashboard from './ReportDashboard.js';
import StandardCriteriaModal from './StandardCriteriaModal.js';

const PMCAgent = ({ language, onOpenSettings }) => {
    const t = i18n[language];
    const [textInput, setTextInput] = useState('');
    const [selectedStandard, setSelectedStandard] = useState('general');
    const [selectedProvider, setSelectedProvider] = useState(() => apiService.getFirstAvailableProvider());
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([]); // Array of { type: 'image'|'text', data, name }
    const [errorMsg, setErrorMsg] = useState(null);
    const fileInputRef = useRef(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const [isCriteriaModalOpen, setIsCriteriaModalOpen] = useState(false);

    const handleAnalyze = async (standardOverride = null) => {
        if ((!textInput.trim() && uploadedFiles.length === 0) || isLoading) return;
        
        setErrorMsg(null);
        if (!apiService.hasKeyForProvider(selectedProvider)) {
            const providerName = AI_PROVIDERS.find(p => p.id === selectedProvider)?.name || selectedProvider;
            setErrorMsg(`Missing API Key for ${providerName}.`);
            return;
        }

        setIsLoading(true);
        const standardToUse = standardOverride || selectedStandard;

        try {
            // Build input array for analysis
            const combinedInput = [...uploadedFiles];
            if (textInput.trim()) {
                combinedInput.push({ type: 'text', data: textInput, name: 'Manual Narrative' });
            }

            const analysis = await apiService.analyzeSchedule(combinedInput, standardToUse, language, selectedProvider);
            setResult(analysis);
        } catch (error) {
            console.error("Analysis Error", error);
            setErrorMsg(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const processFiles = (files) => {
        if (!files || files.length === 0) return;

        Array.from(files).forEach(file => {
            const isImage = file.type.startsWith('image/');
            const reader = new FileReader();
            
            reader.onload = (e) => {
                setUploadedFiles(prev => [
                    ...prev, 
                    { 
                        type: isImage ? 'image' : 'text', 
                        data: e.target.result, 
                        name: file.name 
                    }
                ]);
            };

            if (isImage) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
        });
    };

    const removeFile = (index) => {
        setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleFileChange = (e) => processFiles(e.target.files);
    
    const handleDragEvents = (e, over) => { 
        e.preventDefault(); 
        e.stopPropagation(); 
        setIsDragOver(over); 
    };
    
    const handleDrop = (e) => { 
        handleDragEvents(e, false); 
        processFiles(e.dataTransfer.files); 
    };

    const imageFiles = uploadedFiles.filter(f => f.type === 'image');
    const dataFiles = uploadedFiles.filter(f => f.type === 'text');

    return React.createElement('div', { className: "max-w-7xl mx-auto pb-12 animate-fade-in printable-report relative" },
        // Header (Hidden on Print)
        React.createElement('div', { className: "text-center mb-10 no-print" },
            React.createElement('div', { className: "inline-block p-3 rounded-2xl bg-teal-100 dark:bg-teal-900/30 mb-4" },
                 React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-10 w-10 text-brand-primary", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
                    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" })
                )
            ),
            React.createElement('h2', { className: "text-4xl font-extrabold text-slate-900 dark:text-brand-text mb-2" }, t.agentTitle),
            React.createElement('p', { className: "text-lg text-slate-500 dark:text-brand-text-light max-w-2xl mx-auto" }, t.agentDescription)
        ),

        (!result || isLoading && !result) && React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 no-print mb-12" },
            // Config Sidebar
            React.createElement('div', { className: "lg:col-span-4 space-y-6" },
                React.createElement('div', { className: "bg-white dark:bg-card-gradient p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-lg" },
                    React.createElement('h3', { className: "text-lg font-bold text-slate-900 dark:text-brand-text mb-4" }, t.selectStandard),
                    React.createElement('div', { className: "space-y-3" },
                        PLANNING_STANDARDS.map(std => (
                            React.createElement('button', {
                                key: std.id,
                                onClick: () => setSelectedStandard(std.id),
                                className: `w-full text-left p-3 rounded-lg border transition-all ${selectedStandard === std.id ? 'bg-brand-primary text-white border-brand-primary shadow-md' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-brand-text-light'}`
                            }, language === Language.AR ? std.name.ar : std.name.en)
                        ))
                    )
                ),
                React.createElement('div', { className: "bg-white dark:bg-card-gradient p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-lg" },
                    React.createElement('h3', { className: "text-lg font-bold text-slate-900 dark:text-brand-text mb-4" }, t.selectProvider),
                    React.createElement('div', { className: "space-y-3" },
                        AI_PROVIDERS.map(p => (
                            React.createElement('button', {
                                key: p.id,
                                onClick: () => setSelectedProvider(p.id),
                                className: `w-full text-left p-3 rounded-lg border flex items-center justify-between group ${selectedProvider === p.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-brand-text-light'}`
                            },
                                React.createElement('span', null, p.icon + " " + p.name),
                                selectedProvider === p.id && React.createElement(CheckIcon, { className: "w-5 h-5" })
                            )
                        ))
                    )
                )
            ),

            // Main Upload Area
            React.createElement('div', { className: "lg:col-span-8 flex flex-col gap-6" },
                React.createElement('div', { 
                    className: `relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-3xl transition-all cursor-pointer bg-white dark:bg-card-gradient ${isDragOver ? 'border-brand-primary bg-teal-50 dark:bg-teal-900/20' : 'border-slate-300 dark:border-white/20 hover:border-brand-primary'}`,
                    onDragOver: (e) => handleDragEvents(e, true),
                    onDragLeave: (e) => handleDragEvents(e, false),
                    onDrop: handleDrop,
                    onClick: () => fileInputRef.current?.click()
                },
                    React.createElement('input', { type: "file", multiple: true, ref: fileInputRef, accept: ".csv,.txt,.xml,.xer,image/*", onChange: handleFileChange, className: "hidden" }),
                    React.createElement('div', { className: "bg-slate-100 dark:bg-white/10 p-5 rounded-full mb-4" }, React.createElement(UploadIcon, { className: "h-10 w-10 text-slate-400" })),
                    React.createElement('h3', { className: "text-lg font-bold text-slate-700 dark:text-brand-text" }, t.dragDrop),
                    React.createElement('p', { className: "text-sm text-slate-500 dark:text-brand-text-light" }, t.dragDropSub)
                ),

                // Asset Management List
                uploadedFiles.length > 0 && React.createElement('div', { className: "bg-white dark:bg-card-gradient p-5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm" },
                    React.createElement('div', { className: "flex justify-between items-center mb-4" },
                        React.createElement('h4', { className: "font-bold text-slate-800 dark:text-white" }, "Current Uploads"),
                        React.createElement('button', { onClick: () => setUploadedFiles([]), className: "text-red-500 text-xs font-bold" }, t.clearAll)
                    ),
                    
                    // Images Grid
                    imageFiles.length > 0 && React.createElement('div', { className: "grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3 mb-4" },
                        imageFiles.map((file, idx) => (
                            React.createElement('div', { key: idx, className: "group relative aspect-square bg-slate-100 rounded-lg overflow-hidden border border-slate-200 dark:border-white/10" },
                                React.createElement('img', { src: file.data, className: "w-full h-full object-cover" }),
                                React.createElement('button', { 
                                    onClick: (e) => { e.stopPropagation(); removeFile(uploadedFiles.indexOf(file)); },
                                    className: "absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity" 
                                }, React.createElement('svg', {className:"w-3 h-3", fill:"none", viewBox:"0 0 24 24", stroke:"currentColor"}, React.createElement('path', {strokeLinecap:"round", strokeLinejoin:"round", strokeWidth:2, d:"M6 18L18 6M6 6l12 12"})))
                            )
                        ))
                    ),

                    // Data Files List
                    dataFiles.length > 0 && React.createElement('div', { className: "space-y-2" },
                        dataFiles.map((file, idx) => (
                            React.createElement('div', { key: idx, className: "flex items-center justify-between p-2.5 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-100 dark:border-white/10" },
                                React.createElement('div', { className: "flex items-center gap-2 overflow-hidden" },
                                    React.createElement('svg', {className:"w-4 h-4 text-blue-500", fill:"none", viewBox:"0 0 24 24", stroke:"currentColor"}, React.createElement('path', {strokeLinecap:"round", strokeLinejoin:"round", strokeWidth:2, d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})),
                                    React.createElement('span', { className: "text-xs font-medium truncate text-slate-700 dark:text-brand-text-light" }, file.name)
                                ),
                                React.createElement('button', { 
                                    onClick: () => removeFile(uploadedFiles.indexOf(file)),
                                    className: "text-slate-400 hover:text-red-500 transition-colors"
                                }, React.createElement(TrashIcon, { className: "w-4 h-4" }))
                            )
                        ))
                    )
                ),

                // Text Input / Analysis Action
                React.createElement('div', { className: "bg-white dark:bg-card-gradient rounded-3xl border border-slate-200 dark:border-white/10 shadow-lg overflow-hidden flex flex-col" },
                    React.createElement('textarea', {
                        value: textInput,
                        onChange: (e) => setTextInput(e.target.value),
                        placeholder: t.inputPlaceholder,
                        className: "w-full p-6 bg-transparent border-none resize-none focus:ring-0 text-slate-800 dark:text-brand-text-light h-32 text-sm",
                    }),
                    
                    errorMsg && React.createElement('div', { className: "px-6 py-2" },
                        React.createElement('div', { className: "bg-red-50 text-red-700 p-3 rounded-lg text-xs" }, errorMsg)
                    ),

                    React.createElement('div', { className: "p-4 border-t border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 flex justify-end" },
                        React.createElement('button', {
                            onClick: () => handleAnalyze(),
                            disabled: isLoading || (!textInput.trim() && uploadedFiles.length === 0),
                            className: "bg-brand-primary hover:bg-teal-600 text-white font-bold py-3 px-10 rounded-full transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
                        },
                            isLoading ? React.createElement(Spinner, { size: '5' }) : t.analyzeButton
                        )
                    )
                )
            )
        ),

        isLoading && React.createElement('div', { className: "fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center backdrop-blur-sm" },
            React.createElement('div', { className: "bg-white dark:bg-card-gradient p-10 rounded-3xl shadow-2xl flex flex-col items-center" },
                React.createElement(Spinner, { size: "12" }),
                React.createElement('h3', { className: "mt-6 font-bold text-slate-900 dark:text-white text-xl" }, t.analyzing)
            )
        ),
        
        result && !isLoading && React.createElement(ReportDashboard, { data: result, language: language, onUpdate: (newData) => setResult(newData) }),

        React.createElement(StandardCriteriaModal, { isOpen: isCriteriaModalOpen, onClose: () => setIsCriteriaModalOpen(false), standardId: selectedStandard, language: language })
    );
};

export default PMCAgent;
