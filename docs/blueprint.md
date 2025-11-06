# **App Name**: StatsAnalys

## Core Features:

- Data Import and Normalization: Import and normalize admission statistics from JSON files stored in Google Cloud Storage into Firestore.
- Data Aggregation: Pre-compute and aggregate daily statistics based on different filters (term, round, event) and store them in Firestore for quick access.
- Filtering and Analysis: Allow users to filter and analyze admission statistics by term, admission round, event, university, and application option using an interactive web interface.
- Data Visualization: Provide an interactive overview dashboard with key performance indicators, time series charts, and rankings, built from Firestore data
- Data Export: Enable users to export the current filtered data into CSV or JSON format via signed URLs, allowing for sharing and offline analysis.
- URL Sharing: Synchronize the filter state with URL query parameters so that users can share their analysis configurations easily.
- Fuzzy Search Indexing: Fuzzy search through the flattened titles/codes to find information related to a course offering, along with pointers.

## Style Guidelines:

- Primary color: Deep blue (#003049) to evoke a sense of trust and intelligence, reflecting data-driven insights.
- Background color: Light gray (#E5E8E9), providing a clean, neutral base to ensure data clarity and readability.
- Accent color: Vibrant orange (#D62828) for interactive elements and key data highlights, drawing attention to important insights.
- Headline font: 'Space Grotesk', sans-serif. Body font: 'Inter', sans-serif. Provides a balance between technical precision and legibility.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use a consistent set of minimalist icons to represent different data categories and actions, aiding quick comprehension.
- Implement a clear, structured layout that prioritizes data presentation. Use consistent spacing and visual hierarchy to guide users through the analysis process.