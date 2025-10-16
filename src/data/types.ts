export interface RepoData {
    name: string;
    display_name: string;
    description: string;
    stargazers_count: number;
    topics: string[];
    language: string;
    homepage: string;
    html_url: string;
    created_at: string;
    updated_at: string;
    pushed_at: string;
    preview_image: string;
}

export type ReposData = Record<string, RepoData>;
