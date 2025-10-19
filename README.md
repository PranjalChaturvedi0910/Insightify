# Insightify: AI-Powered Product Recommendation System

Insightify is a sophisticated, end-to-end product recommendation platform that leverages multiple AI techniques to provide an intelligent user experience. Users can search for products using natural language, and the system delivers relevant recommendations complete with AI-generated creative descriptions.

## Core Features

-   **Hybrid Recommendation Engine:** Combines collaborative and content-based filtering for accurate and diverse product suggestions.
-   **Semantic Search:** Utilizes vector embeddings (from text and images) stored in a vector database to understand the contextual meaning of user queries.
-   **AI-Powered Content:**
    -   **NLP:** A Sentence-BERT model analyzes product text to enable semantic understanding and grouping.
    -   **Computer Vision:** A MobileNetV2 model classifies product images and generates embeddings.
    -   **Generative AI:** A lightweight LLM (like Gemini) generates catchy marketing descriptions for recommended products.
-   **Modern Full-Stack Architecture:**
    -   **Frontend:** A clean, responsive UI built with React.
    -   **Backend:** A robust Python server (using FastAPI/Flask) that orchestrates the AI models and serves the API.
-   **Analytics:** A dedicated page to visualize insights from the product dataset.

## Technology Stack

-   **Frontend:** React, TypeScript, TailwindCSS
-   **Backend:** Python, FastAPI
-   **AI/ML:** Scikit-learn, PyTorch/TensorFlow, Sentence-Transformers, Pinecone, Google Gemini
-   **Database:** Pinecone (Vector DB)