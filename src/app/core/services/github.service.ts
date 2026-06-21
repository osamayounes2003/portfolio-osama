import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, of, tap, catchError, map, shareReplay } from 'rxjs';
import { GithubRepo } from '../../models/github-repo.interface';
import { Project } from '../../models/project.interface';
import { FEATURED_PROJECTS } from '../../data/portfolio.data';
import { environment } from '../../../environments/environment';

interface CacheEntry<T> {
  data: T;
  expiry: number;
}

@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly cacheDuration = 60 * 60 * 1000; // 1 hour
  private reposCache$: Observable<Project[]> | null = null;
  private cacheStore = new Map<string, CacheEntry<unknown>>();

  getRepositories(forceRefresh = false): Observable<Project[]> {
    if (forceRefresh) {
      this.reposCache$ = null;
    }

    if (!this.reposCache$) {
      this.reposCache$ = this.fetchRepositories().pipe(
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }

    return this.reposCache$;
  }

  getRepositoryById(id: string): Observable<Project | undefined> {
    return this.getRepositories().pipe(
      map((projects) => projects.find((p) => p.id === id)),
    );
  }

  getStats(): Observable<{ totalProjects: number; totalStars: number; totalForks: number }> {
    return this.getRepositories().pipe(
      map((projects) => ({
        totalProjects: projects.length,
        totalStars: projects.reduce((sum, p) => sum + (p.stars ?? 0), 0),
        totalForks: projects.reduce((sum, p) => sum + (p.forks ?? 0), 0),
      })),
    );
  }

  private fetchRepositories(): Observable<Project[]> {
    if (!isPlatformBrowser(this.platformId)) {
      return of(FEATURED_PROJECTS);
    }

    const cacheKey = `repos-${environment.githubUsername}`;
    const cached = this.getFromCache<Project[]>(cacheKey);
    if (cached) {
      return of(cached);
    }

    const url = `https://api.github.com/users/${environment.githubUsername}/repos?sort=updated&per_page=100`;

    return this.http.get<GithubRepo[]>(url).pipe(
      map((repos) => this.mergeWithFeatured(repos.map((repo) => this.mapRepoToProject(repo)))),
      tap((projects) => this.setCache(cacheKey, projects)),
      catchError(() => of(FEATURED_PROJECTS)),
    );
  }

  private mergeWithFeatured(githubProjects: Project[]): Project[] {
    const localIds = new Set(FEATURED_PROJECTS.map((p) => p.id));
    const localGithubUrls = new Set(
      FEATURED_PROJECTS.filter((p) => p.githubUrl).map((p) => p.githubUrl!.toLowerCase()),
    );

    const filtered = githubProjects.filter((p) => {
      if (localIds.has(p.id)) return false;
      if (p.githubUrl && localGithubUrls.has(p.githubUrl.toLowerCase())) return false;
      return true;
    });

    return [...FEATURED_PROJECTS, ...filtered];
  }

  private mapRepoToProject(repo: GithubRepo): Project {
    return {
      id: repo.name,
      name: repo.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      description: repo.description ?? 'No description available',
      language: repo.language ?? 'Other',
      status: 'completed',
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updatedAt: repo.updated_at,
      githubUrl: repo.html_url,
      liveUrl: repo.homepage ?? undefined,
      technologies: repo.topics.length ? repo.topics : [repo.language ?? 'Other'],
      screenshots: [],
      featured: false,
    };
  }

  private getFromCache<T>(key: string): T | null {
    const entry = this.cacheStore.get(key) as CacheEntry<T> | undefined;
    if (entry && Date.now() < entry.expiry) {
      return entry.data;
    }
    this.cacheStore.delete(key);
    return null;
  }

  private setCache<T>(key: string, data: T): void {
    this.cacheStore.set(key, { data, expiry: Date.now() + this.cacheDuration });
  }

  invalidateCache(): void {
    this.cacheStore.clear();
    this.reposCache$ = null;
  }
}
