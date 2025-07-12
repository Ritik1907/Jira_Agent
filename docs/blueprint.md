# **App Name**: JQL Agent

## Core Features:

- English to JQL Conversion: Converts plain English Jira search queries into JQL using a generative AI tool.
- Voice Search: Allows users to search via voice input, using the Web Speech API.
- Search Content: Can search the matching title, description, comments etc.
- JQL Display: Displays the converted JQL query in a text area with syntax highlighting.
- Copy and Open in Jira: Provides buttons to copy the JQL query to the clipboard and open it directly in Jira (if the Jira base URL is configured).
- Save Favorite Queries: Allows users to save favorite queries for quick access.
- Query History: Implements a 'Query History' tab to view the last two conversion history.
- Toast Notifications: Integrates toast notifications for success/error feedback.
- Create Jira Ticket: Create a Jira Ticket option for creating a new ticket with necessary details.

## Style Guidelines:

- Primary color: Deep Blue (#3F51B5) to establish a professional and trustworthy feel.
- Background color: Light Gray (#F5F5F5), to reduce visual fatigue and improve readability.
- Accent color: Soft Green (#8BC34A), used sparingly to draw attention to key interactive elements like buttons, especially the 'Convert to JQL' button. This should subtly reference Jira’s brand color without directly copying it.
- Body and headline font: 'Inter', a grotesque-style sans-serif font, will be used for its modern and neutral appearance, ensuring readability and a clean user experience.
- Use a consistent set of simple, line-based icons for common actions (copy, open, save, share) to maintain a clean and modern aesthetic.
- Subtle transitions and animations for button hovers and toast notifications. For example, the 'Convert to JQL' button uses a gradient animation.
- A clean, page layout with a focus on usability and mobile responsiveness. Use clear visual hierarchy to guide the user through the query conversion process.