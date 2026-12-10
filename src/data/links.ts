// URL builders for the repositories the diagram links into. Fieldhouse and the docs
// repository are private: links into them open only for members of the organisation.

const GH = 'https://github.com/immediately-run';

export const fh = (path: string, label: string) => ({
  label,
  url: `${GH}/fieldhouse/${path.endsWith('/') ? 'tree' : 'blob'}/main/${path.replace(/\/$/, '')}`,
  private: true,
});

export const baton = (path: string, label: string) => ({
  label,
  url: `${GH}/baton/${path.endsWith('/') ? 'tree' : 'blob'}/main/${path.replace(/\/$/, '')}`,
});

export const repo = (name: string, label: string, isPrivate = false) => ({
  label,
  url: `${GH}/${name}`,
  private: isPrivate || undefined,
});

export const ext = (url: string, label: string) => ({ label, url });
