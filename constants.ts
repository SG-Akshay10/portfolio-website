import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
    name: "Akshay S G",
    title: "Associate Software Engineer",
    contact: {
        email: "akshay10sg@gmail.com",
        phone: "+91 9176090049",
        location: "Bengaluru, India"
    },
    links: {
        linkedin: "https://www.linkedin.com/in/akshay-s-g-a81516239/",
        github: "https://github.com/SG-Akshay10",
        resume: "https://drive.google.com/file/d/1qIDe7IVKzSJD6KScfY4-Y652c_oRart3/view?usp=sharing"
    },
    skills: {
        languages: ["Python", "C", "JavaScript", "HTML/CSS", "React.js", "FastAPI", "Streamlit"],
        tools: ["Tableau", "SQL", "PostgreSQL", "Supabase", "Snowflake", "MongoDB", "Figma", "GitHub", "Docker", "Hugging Face"],
        ai_ml: ["PyTorch", "TensorFlow", "Scikit-learn", "LangChain", "LangGraph", "LlamaIndex", "AWS Bedrock", "FAISS", "PGVector", "Ollama", "Pandas", "NumPy", "OpenCV"]
    },
    experience: [
        {
            company: "Digital.ai",
            role: "Associate Software Engineer",
            period: "Feb 2025 - Oct 2026",
            location: "Bengaluru, India",
            highlights: [
                {
                    text: "Developed Quick Protect, an AI-powered security analysis platform that enables sales engineers to assess the security posture of Android and iOS applications, streamlining the process from binary analysis to customer proposal generation.",
                    subItems: [
                        "Static analysis: Automated APK and IPA decompilation with Androguard and Ghidra, and added an LLM-based deobfuscation step that recovers readable class and method names, making the resulting RAG knowledge base searchable and enabling AI agents to surface hardcoded secrets, weak cryptography, and missing anti-tamper protections.",
                        "Dynamic analysis: Launched apps on a connected Android device and attached Frida hooks to observe file access, cryptographic operations, and debugger and tamper detection in real time, capturing them as structured runtime evidence. AI agents cross-validate findings against the recorded events to eliminate unsupported claims before generating reports."
                    ]
                },
                {
                    text: "Architected an autonomous GUI agent that independently explores mobile apps to build a knowledge base of UI element behavior, enabling task execution without human-labeled training data.",
                    subItems: [
                        "Built an automated exploration pipeline using Android ADB and a multimodal LLM agent to autonomously navigate apps and generate function-aware interaction trajectories, with configurable branching factor, depth, and step limits.",
                        "Implemented an unsupervised knowledge-mining module that extracts transition-aware knowledge (action → UI state-change pairs) from exploration trajectories, converting raw interaction data into a structured, embeddable knowledge base.",
                        "Designed a retrieval microservice that serves relevant mined knowledge to the agent at inference time, allowing real-time task execution to be grounded in previously discovered UI behavior.."
                    ]
                },
                {
                    text: "Developed AI-Quick-Insight, a business intelligence platform that enables non-technical users to query complex databases using natural language, automatically generating visualizations from conversational inputs.",
                    subItems: [
                        "Designed semantic search to identify relevant database tables integrated with LLM-based ambiguity detection that asks clarifying questions and rephrases unclear user inputs.",
                        "Developed natural language to SQL converter that generates optimized, validated queries from refined user questions, maintaining database security and query accuracy.",
                        "Created end-to-end pipeline delivering query results as JSON to frontend, automatically generating appropriate charts and graphs for instant data insights."
                    ]
                },
                "Built a Retrieval Augmented Generation (RAG) based chatbot using LangChain, FastAPI, and PGVector to automate responses for documentation-related queries, leading to a 40% reduction in monthly customer support inquiries and significantly decreasing reliance on the services team."
            ]
        },
        {
            company: "Matrice.ai",
            role: "Machine Learning Engineering Intern",
            period: "June 2024 - Jan 2025",
            location: "Remote",
            highlights: [
                {
                    text: "Built a no-code computer vision platform enabling users to train, annotate, export, and deploy models without writing code.",
                    subItems: [
                        "Engineered cloud-based data ingestion pipeline with parallel batch processing for efficient customer uploads, achieving 75% reduction in upload time by replacing sequential zip extraction with multi-threaded folder processing.",
                        "Engineered automated training pipeline with configurable parameters (epochs, learning rate, model selection) and integrated multiple state-of-the-art computer vision architectures including YOLO, EVA, and DINO.",
                        "Implemented model export functionality supporting multiple formats (ONNX, TensorRT) with seamless deployment pipeline using hosted inference servers."
                    ]
                }
            ]
        },
        {
            company: "Sports Mechanics",
            role: "Data Science Intern",
            period: "Dec 2023 - May 2024",
            location: "Chennai, India",
            highlights: [
                {
                    text: "Developed an AI-powered cricket commentary system that combines real-time event detection with automated commentary generation to enhance live match experiences and reduce manual commentary effort by 80%.",
                    subItems: [
                        "Built real-time notification engine using Python to analyze live match data from cricket databases, detect key events using a rule-based system, and integrate with the commentary model to dynamically enrich responses.",
                        "Fine-tuned a quantized Mistral-7B language model for generating AI cricket commentary using enriched ball-by-ball metadata with dynamic context awareness.",
                    ]
                },
                "Trained a YOLO model to extract bowler metrics (ball grip, delivery type, line, length, speed) from match footage, enabling performance analysis for coaching and scouting."
            ]
        }
    ],
    projects: [
        {
            name: "Dalal AI",
            tech: "Python, FastAPI, Langgraph, Next.js, Supabase",
            description: [
                "Full-stack stock investment tracking and analysis platform with AI-powered insights, portfolio management, and personalized alerts.",
                "AI-powered market analysis: Utilizes Large Language Models to analyze market trends, news sentiment, and company fundamentals to provide actionable trading insights.",
                "Portfolio management: Enables users to track multiple investments, monitor performance, and receive real-time updates on portfolio value and potential risks.",
                "Personalized alerts: Delivers custom notifications for significant market changes, investment opportunities, or risk alerts based on user preferences and portfolio holdings.",
                "LangGraph orchestration: Manages complex workflows for market data aggregation, AI analysis, and alert generation through a modular, state-aware architecture.",
                "Next.js frontend with FastAPI backend: Delivers a responsive, real-time user experience with robust API security and scalable data handling."
            ],
            link: "https://github.com/SG-Akshay10/dalal_ai"
        },
        {
            name: "Synth-FM",
            tech: "React, Python, FastAPI, OpenAI/Gemini/Groq, Kokoro TTS",
            description: [
                "End-to-end AI platform that autonomously generates engaging, multi-speaker podcasts from any topic.",
                "Integrates multiple LLMs (OpenAI, Gemini, Groq) for diverse and dynamic script generation.",
                "Utilizes high-fidelity Kokoro TTS for realistic voice synthesis, featuring intelligent background music mixing."
            ],
            link: "https://github.com/SG-Akshay10/synth-fm",
            addonLink: "https://synth-fm.netlify.app/"
        },
        {
            name: "SafeScroll",
            tech: "Python, FastAPI, JavaScript, Firefox Extension, TensorFlow.js",
            description: [
                "Privacy-first browser extension for real-time NSFW content detection.",
                "Utilizes on-device machine learning for instant blurring of sensitive images.",
                "Ensures user privacy by processing all data locally without external server calls."
            ],
            link: "https://github.com/SG-Akshay10/SafeScroll",
            addonLink: "https://addons.mozilla.org/en-US/firefox/addon/safescroll-nsfw-blocker/"
        },
        {
            name: "Chat-with-PDF",
            tech: "Python, LangChain, Gemini API, React",
            description: [
                "RAG-based QA system for chatting with PDF documents.",
                "Supports multiple file uploads and source citations.",
                "Built with efficient vector retrieval."
            ],
            link: "https://github.com/SG-Akshay10/Chat-with-PDF"
        },
        {
            name: "TweetGuardian",
            tech: "Python, BERT, TensorFlow, Hugging Face",
            description: [
                "Tweet abuse classifier using BERT+MLP architecture.",
                "Achieved F1 score of 0.91 on test dataset.",
                "Deployed for real-time abuse detection."
            ],
            link: "https://github.com/SG-Akshay10/TweetGuardian"
        },
        {
            name: "Startup-Hackathon",
            tech: "Full Stack, AI Integration",
            description: [
                "Innovative solution developed for a startup hackathon.",
                "Solved key industry pain points using AI.",
                "Rapid prototype development and deployment."
            ],
            link: "https://github.com/SG-Akshay10/Startup-Hackathon"
        },
        {
            name: "Fashion-image-segmentation",
            tech: "Computer Vision, Image Segmentation",
            description: [
                "Precise segmentation of fashion items in images.",
                "Utilizes advanced segmentation architectures.",
                "Applicable for e-commerce and virtual try-ons."
            ],
            link: "https://github.com/SG-Akshay10/Fashion-image-segmentation"
        },
        {
            name: "ANPR",
            tech: "OpenCV, OCR, Python",
            description: [
                "Automatic Number Plate Recognition system.",
                "Real-time detection and text extraction.",
                "Suitable for traffic management and security."
            ],
            link: "https://github.com/SG-Akshay10/ANPR"
        },
        {
            name: "Suicide-Data-Analysis",
            tech: "Python, Tableau, Pandas",
            description: [
                "In-depth analysis of suicide rates and trends.",
                "Identifies key socio-economic factors.",
                "Provides actionable insights for mental health awareness."
            ],
            link: "https://github.com/SG-Akshay10/Suicide-Data-Analysis"
        },
        {
            name: "Movie-Recommendation",
            tech: "Cosine Similarity, Collaborative Filtering",
            description: [
                "Personalized movie recommender system.",
                "Uses collaborative and content-based filtering.",
                "Enhances user discovery experience."
            ],
            link: "https://github.com/SG-Akshay10/movie-recommendation"
        }
    ],
    education: [
        {
            institution: "Shiv Nadar University Chennai",
            degree: "B.Tech Artificial Intelligence and Data Science",
            period: "Sep. 2021 – July 2025",
            gpa: "CGPA: 8.3/10.0"
        }
    ]
};
