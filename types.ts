export interface Comment {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// JIRA-like Structures

export interface JiraAvatarUrls {
    '48x48': string;
    '24x24': string;
    '16x16': string;
    '32x32': string;
}

export interface JiraUser {
    self: string;
    name: string;
    key: string;
    emailAddress: string;
    avatarUrls: JiraAvatarUrls;
    displayName: string;
    active: boolean;
    timeZone: string;
}

export interface JiraStatusCategory {
    self: string;
    id: number;
    key: string;
    colorName: string;
    name: string;
}

export interface JiraStatus {
    self: string;
    description: string;
    iconUrl: string;
    name: string;
    id: string;
    statusCategory: JiraStatusCategory;
}

export interface JiraPriority {
    self: string;
    iconUrl: string;
    name: string;
    id: string;
}

export interface JiraIssuetype {
    self: string;
    id: string;
    description: string;
    iconUrl: string;
    name: string;
    subtask: boolean;
}

export interface JiraProject {
    self: string;
    id: string;
    key: string;
    name: string;
    projectTypeKey: string;
    avatarUrls: JiraAvatarUrls;
}

export interface JiraComment {
    id: number;
    author: JiraUser;
    body: string;
    created: string;
    updated: string;
}

export interface JiraFields {
    summary: string;
    description: string | null;
    issuetype: JiraIssuetype;
    project: JiraProject;
    status: JiraStatus;
    priority: JiraPriority;
    assignee: JiraUser | null;
    reporter: JiraUser;
    creator: JiraUser;
    created: string;
    updated: string;
    labels: string[];
    components: {
        self: string;
        id: string;
        name: string;
    }[];
    comment: {
        comments: JiraComment[];
        maxResults: number;
        total: number;
        startAt: number;
    };
    [key: string]: any; // for custom fields
}

export interface JiraIssue {
    expand: string;
    id: string;
    self: string;
    key: string;
    fields: JiraFields;
}
