import AllRepoData from "@/data/repos.json";
import type { RepoData, ReposData } from "./types";

const typedRepoData = AllRepoData as ReposData;

export const featuredRepos = [
    "simpleplain",
] as (keyof typeof typedRepoData)[];

export const FeaturedRepoData: RepoData[] = featuredRepos
    .map((key) => typedRepoData[key])
    .filter((repo): repo is RepoData => repo !== undefined);