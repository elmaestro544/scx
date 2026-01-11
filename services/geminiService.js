
import { GoogleGenAI } from "@google/genai";
import { PLANNING_STANDARDS, AI_PROVIDERS } from "../constants.js";

// Helper to get specific keys
const getKey = (keyName) => {
    const localKey = typeof localStorage !== 'undefined' ? localStorage.getItem(keyName) : null;
    if (localKey) return localKey;
    const runtimeEnv = (typeof window !== 'undefined' && window.process?.env) ? window.process.env : {};
    const runtimeKey = runtimeEnv[keyName];
    if (runtimeKey && !runtimeKey.startsWith('__VITE') && !runtimeKey.startsWith('YOUR_')) {
        return runtimeKey;
    }
    return null;
};

// Helper to get configured model
const getModel = (providerId) => {
    const provider = AI_PROVIDERS.find(p => p.id === providerId);
    if (!provider) return 'gemini-3-flash-preview'; 
    
    let keyName = '';
    switch(providerId) {
        case 'gemini': keyName = 'VITE_GEMINI_MODEL'; break;
        case 'openai': keyName = 'VITE_OPENAI_MODEL'; break;
        case 'groq': keyName = 'VITE_GROQ_MODEL'; break;
        case 'openrouter': keyName = 'VITE_OPENROUTER_MODEL'; break;
    }
    
    const configuredModel = getKey(keyName);
    return configuredModel || provider.defaultModel;
};

// Check if *any* valid key exists
export const isAnyModelConfigured = () => {
    return !!getKey('VITE_API_KEY') || 
           !!getKey('VITE_OPENAI_API_KEY') || 
           !!getKey('VITE_OPENROUTER_API_KEY') || 
           !!getKey('VITE_GROQ_API_KEY');
};

export const getFirstAvailableProvider = () => {
    if (getKey('VITE_API_KEY')) return 'gemini';
    if (getKey('VITE_OPENAI_API_KEY')) return 'openai';
    if (getKey('VITE_GROQ_API_KEY')) return 'groq';
    if (getKey('VITE_OPENROUTER_API_KEY')) return 'openrouter';
    return 'gemini'; 
};

export const hasKeyForProvider = (providerId) => {
    switch(providerId) {
        case 'gemini': return !!getKey('VITE_API_KEY');
        case 'openai': return !!getKey('VITE_OPENAI_API_KEY');
        case 'groq': return !!getKey('VITE_GROQ_API_KEY');
        case 'openrouter': return !!getKey('VITE_OPENROUTER_API_KEY');
        default: return false;
    }
};

const cleanAndParseJSON = (str) => {
    if (!str) return null;
    let cleanStr = str;
    const codeBlockRegex = /```(?:json)?\s*([\s\S]*?)```/;
    const match = codeBlockRegex.exec(cleanStr);
    if (match) cleanStr = match[1];
    
    const firstOpen = cleanStr.indexOf('{');
    if (firstOpen === -1) throw new Error("No JSON object found.");
    cleanStr = cleanStr.substring(firstOpen);

    let lastCloseIndex = cleanStr.lastIndexOf('}');
    while (lastCloseIndex !== -1) {
        const attempt = cleanStr.substring(0, lastCloseIndex + 1);
        try {
            return JSON.parse(attempt);
        } catch (e) {
            lastCloseIndex = cleanStr.lastIndexOf('}', lastCloseIndex - 1);
        }
    }
    throw new Error("Failed to parse AI response.");
};

export const analyzeSchedule = async (inputFiles, standardId, language, providerId = 'gemini') => {
    
    const standardObj = PLANNING_STANDARDS.find(s => s.id === standardId);
    const standardName = standardObj ? standardObj.name.en : "General Best Practices";

    const systemInstruction = `You are a Senior Expert in Project Management and Scheduling QA (Primavera P6/MSP Expert).
    Your task is to analyze schedule data from multiple sources (Screenshots, XER files, CSV, or Text) and generate a structured PowerBI-style dataset.

    ### PRIMAVERA XER PARSING:
    If an XER file is provided as text, look for tables starting with %T like:
    - %T TASK: Contains Activity ID (task_code), Name (task_name), Durations, Dates.
    - %T TASKRSRC: Resource assignments.
    - %T TASKPRED: Relationships and Lags.
    Use this raw data to perform a deeper forensic health check.

    ### DUAL LANGUAGE OUTPUT:
    All narrative fields must be objects with 'en' and 'ar'.

    ### Specific Report Sections:
    - Overview Stats: Total activities, critical activities, duration.
    - Health Check: Evaluate against **${standardName}**.
    - Activities: List the most relevant activities found.

    ### Output Format:
    Return ONLY a JSON object:
    {
        "projectOverview": { "totalActivities": 0, "criticalActivities": 0, "duration": 0, "startDate": "DD/MM/YYYY", "finishDate": "DD/MM/YYYY", "dataDate": "DD/MM/YYYY" },
        "dcmaAnalysis": [ { "metric": {"en":"","ar":""}, "description": {"en":"","ar":""}, "value": 0, "target": 5, "status": "PASS", "found": 0, "total": 0 } ],
        "technicalFindings": [ { "title": {"en":"","ar":""}, "description": {"en":"","ar":""} } ],
        "nonComplianceIssues": [ { "title": {"en":"","ar":""}, "description": {"en":"","ar":""} } ],
        "riskAssessment": { "level": "High", "description": {"en":"","ar":""} },
        "activities": [ { "id": "", "name": "", "duration": 0, "start": "", "finish": "", "totalFloat": 0, "critical": true } ],
        "summary": {"en":"","ar":""},
        "recommendations": [ {"en":"","ar":""} ],
        "contractorNote": {"en":"","ar":""}
    }`;

    try {
        const currentKey = getKey(providerId === 'gemini' ? 'VITE_API_KEY' : 
                          providerId === 'openai' ? 'VITE_OPENAI_API_KEY' : 
                          providerId === 'groq' ? 'VITE_GROQ_API_KEY' : 'VITE_OPENROUTER_API_KEY');
        
        if (!currentKey) throw new Error(`${providerId} API Key missing.`);

        if (providerId === 'gemini') {
            const client = new GoogleGenAI({ apiKey: currentKey });
            const selectedModel = getModel('gemini');

            // Handle multiple parts (Gemini Multimodal)
            const parts = [];
            
            // Check if inputFiles is a single string (legacy) or an array
            const files = Array.isArray(inputFiles) ? inputFiles : [{ type: 'text', data: inputFiles }];

            files.forEach(file => {
                if (file.type === 'image') {
                    const base64Data = file.data.includes('base64,') ? file.data.split('base64,')[1] : file.data;
                    parts.push({ inlineData: { mimeType: 'image/png', data: base64Data } });
                } else {
                    parts.push({ text: `Source (${file.name || 'Data'}):\n${file.data}` });
                }
            });

            if (parts.length === 0) throw new Error("No data provided for analysis.");

            const result = await client.models.generateContent({
                model: selectedModel,
                contents: { parts },
                config: { 
                    systemInstruction,
                    responseMimeType: "application/json" 
                }
            });

            return cleanAndParseJSON(result.text);
        } else {
            // OpenAI/Others logic would go here, simplified for now to focus on Gemini
            throw new Error(`${providerId} currently only supports single text input. Please use Gemini for multimodal/XER analysis.`);
        }

    } catch (e) {
        console.error(`${providerId} Analysis Failed:`, e);
        throw e;
    }
};
