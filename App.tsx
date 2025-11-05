
import React, { useState, useCallback } from 'react';
import { Post, Comment, JiraIssue, JiraUser, JiraStatus, JiraPriority, JiraIssuetype, JiraProject, JiraComment } from './types';
import { fetchPosts, fetchCommentsForPost } from './services/apiService';
import GeneratorForm from './components/GeneratorForm';
import ProgressBar from './components/ProgressBar';
import { FileJsonIcon } from './components/Icons';

// --- Mock Data for JIRA-like structure ---
const MOCK_USERS: JiraUser[] = [
    { self: "https://jira-api.example.com/rest/api/2/user?username=bbheemar", name: "bbheemar", key: "JIRAUSER80413", emailAddress: "bbheemar@example.com", avatarUrls: { '48x48': "https://i.pravatar.cc/48?u=1", '24x24': "https://i.pravatar.cc/24?u=1", '16x16': "https://i.pravatar.cc/16?u=1", '32x32': "https://i.pravatar.cc/32?u=1" }, displayName: "Basanth Bheemaraju", active: true, timeZone: "Asia/Kolkata" },
    { self: "https://jira-api.example.com/rest/api/2/user?username=rohitk", name: "rohitk", key: "JIRAUSER85087", emailAddress: "rohitk@example.com", avatarUrls: { '48x48': "https://i.pravatar.cc/48?u=2", '24x24': "https://i.pravatar.cc/24?u=2", '16x16': "https://i.pravatar.cc/16?u=2", '32x32': "https://i.pravatar.cc/32?u=2" }, displayName: "Rohit Kumar", active: true, timeZone: "Etc/GMT" },
    { self: "https://jira-api.example.com/rest/api/2/user?username=smarston", name: "smarston", key: "JIRAUSER91234", emailAddress: "smarston@example.com", avatarUrls: { '48x48': "https://i.pravatar.cc/48?u=3", '24x24': "https://i.pravatar.cc/24?u=3", '16x16': "https://i.pravatar.cc/16?u=3", '32x32': "https://i.pravatar.cc/32?u=3" }, displayName: "Sarah Marston", active: false, timeZone: "America/New_York" },
];

const MOCK_STATUSES: JiraStatus[] = [
    { self: "https://jira-api.example.com/rest/api/2/status/1", description: "The issue is open and ready for the assignee to start work on it.", iconUrl: "https://jira-api.example.com/images/icons/statuses/open.png", name: "Open", id: "1", statusCategory: { self: "https://jira-api.example.com/rest/api/2/statuscategory/2", id: 2, key: "new", colorName: "blue-gray", name: "To Do" }},
    { self: "https://jira-api.example.com/rest/api/2/status/3", description: "This issue is being actively worked on at the moment by the assignee.", iconUrl: "https://jira-api.example.com/images/icons/statuses/inprogress.png", name: "In Progress", id: "3", statusCategory: { self: "https://jira-api.example.com/rest/api/2/statuscategory/4", id: 4, key: "indeterminate", colorName: "yellow", name: "In Progress" }},
    { self: "https://jira-api.example.com/rest/api/2/status/6", description: "The issue is considered finished, the resolution is correct.", iconUrl: "https://jira-api.example.com/images/icons/statuses/closed.png", name: "Closed", id: "6", statusCategory: { self: "https://jira-api.example.com/rest/api/2/statuscategory/3", id: 3, key: "done", colorName: "success", name: "Done" }}
];

const MOCK_PRIORITIES: JiraPriority[] = [
    { self: "https://jira-api.example.com/rest/api/2/priority/7", iconUrl: "https://jira-api.example.com/images/icons/priorities/major.svg", name: "High", id: "7" },
    { self: "https://jira-api.example.com/rest/api/2/priority/8", iconUrl: "https://jira-api.example.com/images/icons/Exclamation.png", name: "Medium", id: "8" },
    { self: "https://jira-api.example.com/rest/api/2/priority/9", iconUrl: "https://jira-api.example.com/images/icons/priorities/minor.svg", name: "Low", id: "9" }
];

const MOCK_ISSUETYPES: JiraIssuetype[] = [
    { self: "https://jira-api.example.com/rest/api/2/issuetype/3", id: "3", description: "A task that needs to be done.", iconUrl: "https://jira-api.example.com/secure/viewavatar?size=xsmall&avatarId=17118&avatarType=issuetype", name: "Task", subtask: false },
    { self: "https://jira-api.example.com/rest/api/2/issuetype/5", id: "5", description: "The sub-task of the issue", iconUrl: "https://jira-api.example.com/secure/viewavatar?size=xsmall&avatarId=17116&avatarType=issuetype", name: "Sub-task", subtask: true }
];

const MOCK_PROJECTS: JiraProject[] = [
    { self: "https://jira-api.example.com/rest/api/2/project/55122", id: "55122", key: "TLE", name: "Threat Logic Engineering", projectTypeKey: "software", avatarUrls: { '48x48': "https://jira-api.example.com/secure/projectavatar?pid=55122&avatarId=13409", '24x24': "https://jira-api.example.com/secure/projectavatar?size=small&pid=55122&avatarId=13409", '16x16': "https://jira-api.example.com/secure/projectavatar?size=xsmall&pid=55122&avatarId=13409", '32x32': "https://jira-api.example.com/secure/projectavatar?size=medium&pid=55122&avatarId=13409" }},
    { self: "https://jira-api.example.com/rest/api/2/project/12345", id: "12345", key: "WEB", name: "Website Redesign", projectTypeKey: "business", avatarUrls: { '48x48': "https://jira-api.example.com/secure/projectavatar?pid=12345&avatarId=13410", '24x24': "https://jira-api.example.com/secure/projectavatar?size=small&pid=12345&avatarId=13410", '16x16': "https://jira-api.example.com/secure/projectavatar?size=xsmall&pid=12345&avatarId=13410", '32x32': "https://jira-api.example.com/secure/projectavatar?size=medium&pid=12345&avatarId=13410" }}
]

const App: React.FC = () => {
    const [numRows, setNumRows] = useState<number>(100000);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [statusMessage, setStatusMessage] = useState<string>('Ready to generate data.');
    const [error, setError] = useState<string | null>(null);

    // FIX: Moved helper functions inside the component and wrapped with useCallback
    // to resolve a cascade of scoping errors. This ensures the functions are
    // correctly parsed and have access to the component's scope.
    const pickRandom = useCallback(<T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)], []);

    const createJiraIssueFromPost = useCallback((post: Post, comments: Comment[]): JiraIssue => {
        const creationDate = new Date();
        creationDate.setDate(creationDate.getDate() - Math.floor(Math.random() * 365));
        const updateDate = new Date(creationDate.getTime() + Math.random() * (Date.now() - creationDate.getTime()));

        const reporter = pickRandom(MOCK_USERS);
        const creator = Math.random() > 0.5 ? reporter : pickRandom(MOCK_USERS);
        const assignee = Math.random() > 0.3 ? pickRandom(MOCK_USERS) : null;
        const project = pickRandom(MOCK_PROJECTS);

        const jiraComments: JiraComment[] = comments.map(c => {
             const author = pickRandom(MOCK_USERS);
             const commentCreationDate = new Date(creationDate.getTime() + Math.random() * (updateDate.getTime() - creationDate.getTime()));
             return {
                id: c.id,
                author: author,
                body: c.body,
                created: commentCreationDate.toISOString(),
                updated: commentCreationDate.toISOString()
             }
        });

        return {
            expand: "operations,versionedRepresentations,editmeta,changelog,renderedFields",
            id: post.id.toString(),
            self: `https://jira-api.example.com/rest/api/2/issue/${post.id}`,
            key: `${project.key}-${post.id}`,
            fields: {
                summary: post.title,
                description: post.body,
                issuetype: pickRandom(MOCK_ISSUETYPES),
                project: project,
                status: pickRandom(MOCK_STATUSES),
                priority: pickRandom(MOCK_PRIORITIES),
                assignee: assignee,
                reporter: reporter,
                creator: creator,
                created: creationDate.toISOString(),
                updated: updateDate.toISOString(),
                labels: ["performance", "data-pipeline", `release-${Math.ceil(Math.random()*5)}`],
                components: [{
                    self: `https://jira-api.example.com/rest/api/2/component/83006`,
                    id: "83006",
                    name: "Data Ingestion"
                }],
                comment: {
                    comments: jiraComments,
                    maxResults: jiraComments.length,
                    total: jiraComments.length,
                    startAt: 0
                },
                customfield_10000: `val-${Math.random().toString(36).substring(2, 10)}`,
                customfield_10001: Math.floor(Math.random() * 1000),
                customfield_16057: {
                    self: "https://jira-api.example.com/jira/rest/api/2/customFieldOption/16869",
                    value: pickRandom(["Yes", "No"]),
                    id: pickRandom(["16869", "16870"]),
                }
            },
        };
    }, [pickRandom]);


    const handleGenerate = useCallback(async () => {
        setIsGenerating(true);
        setError(null);
        setProgress(0);
        setStatusMessage('Fetching API data for templates...');

        try {
            const basePosts = await fetchPosts();
            const baseRecords: JiraIssue[] = await Promise.all(
                basePosts.map(async (post) => {
                    const comments = await fetchCommentsForPost(post.id);
                    return createJiraIssueFromPost(post, comments);
                })
            );

            if (baseRecords.length === 0) {
                throw new Error("Failed to fetch template data from API.");
            }

            setStatusMessage('Generating Jira issue data stream...');

            let generatedCount = 0;
            let currentIssueId = 101; 
            
            const stream = new ReadableStream({
                start(controller) {
                    const encoder = new TextEncoder();

                    function pushData() {
                        const CHUNK_SIZE = 2000; // Smaller chunk for more complex objects
                        let recordsInChunk = 0;

                        if (generatedCount === 0) {
                             const header = `{"expand":"schema,names","startAt":0,"maxResults":${numRows},"total":${numRows},"issues":[`;
                             controller.enqueue(encoder.encode(header));
                        }

                        while (recordsInChunk < CHUNK_SIZE && generatedCount < numRows) {
                            const template = baseRecords[generatedCount % baseRecords.length];
                            const newId = currentIssueId++;
                            const newKey = `${template.fields.project.key}-${newId}`;

                            const newRecord: JiraIssue = {
                                ...template,
                                id: newId.toString(),
                                self: `https://jira-api.example.com/rest/api/2/issue/${newId}`,
                                key: newKey,
                                fields: {
                                    ...template.fields,
                                    summary: `${template.fields.summary} (Generated #${generatedCount + 1})`,
                                    // Randomize some fields for variety
                                    status: pickRandom(MOCK_STATUSES),
                                    priority: pickRandom(MOCK_PRIORITIES),
                                    assignee: Math.random() > 0.3 ? pickRandom(MOCK_USERS) : null,
                                }
                            };
                            
                            const prefix = (generatedCount === 0) ? '' : ',';
                            const jsonString = prefix + JSON.stringify(newRecord);
                            controller.enqueue(encoder.encode(jsonString));

                            generatedCount++;
                            recordsInChunk++;
                        }

                        const newProgress = Math.round((generatedCount / numRows) * 100);
                        setProgress(newProgress);
                        setStatusMessage(`Streaming... ${generatedCount.toLocaleString()} / ${numRows.toLocaleString()} issues processed.`);

                        if (generatedCount < numRows) {
                            setTimeout(pushData, 0); // Yield to main thread for UI updates
                        } else {
                            controller.enqueue(encoder.encode(']}'));
                            controller.close();
                        }
                    }
                    pushData();
                }
            });

            const response = new Response(stream, {
                headers: { 'Content-Type': 'application/json' },
            });

            const blob = await response.blob();
            
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `generated_jira_issues_${numRows}_records.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            
            setStatusMessage(`Successfully downloaded ${numRows.toLocaleString()} issues.`);

        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Generation failed: ${errorMessage}`);
            setStatusMessage('Error occurred. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    }, [numRows, createJiraIssueFromPost, pickRandom]);

    return (
        <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
            <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 transform transition-all duration-500">
                <header className="text-center space-y-2">
                    <div className="flex justify-center items-center gap-4">
                       <FileJsonIcon className="w-10 h-10 text-primary-400" />
                       <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                           Complex JSON Generator
                       </h1>
                    </div>
                    <p className="text-gray-400 max-w-md mx-auto">
                        Generate large, nested JSON files for your data engineering pipelines.
                    </p>
                </header>

                <main className="space-y-6">
                    <GeneratorForm
                        numRows={numRows}
                        setNumRows={setNumRows}
                        onGenerate={handleGenerate}
                        isGenerating={isGenerating}
                    />
                    
                    {isGenerating && (
                        <ProgressBar progress={progress} statusMessage={statusMessage} />
                    )}

                    {error && (
                        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                            <p>{error}</p>
                        </div>
                    )}

                    {!isGenerating && !error && progress === 100 && (
                        <div className="bg-gray-700/50 p-6 rounded-xl flex flex-col items-center text-center space-y-4">
                           <h3 className="text-xl font-semibold text-green-400">{statusMessage}</h3>
                           <p className="text-gray-300">Your file is ready. You can generate another file now.</p>
                        </div>
                    )}
                </main>
            </div>
             <footer className="text-center mt-8 text-gray-500 text-sm">
                <p>Built for data engineers by a world-class React engineer.</p>
            </footer>
        </div>
    );
};

export default App;
