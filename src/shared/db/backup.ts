const APP_ID = 'aprende-japones';
const FORMAT_VERSION = 1;

type Backup = {
  app: typeof APP_ID;
  version: number;
  exportedAt: string;
  progress: ProgressSnapshot;
};

// Creates a backup with the right format based on the DB's content
export function createBackup (progress: ProgressSnapshot, now = new Date()): Backup {
  return { app: APP_ID, version: FORMAT_VERSION, exportedAt: now.toISOString(), progress };
}

// Generates a filename for generating backup files
export function backupFileName (now = new Date()): string {
  return `${APP_ID}-progress-${now.toISOString().slice(0, 10)}.json`;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

// Parses a backup file to get the user's progress from it
export function parseBackup(text: string): ParseResult {
  let data;

  // Parse it to a JSON, if possible
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'not-json' };
  }

  // It was a JSON, but not a valid format for a potential backup
  if (typeof data !== 'object' || data === null){
    return { ok: false, reason: 'not-a-backup' };
  }

  const backup = data as Partial<Backup>;

  // It's a backup, but not for this app or something's wrong with the versioning
  if (backup.app !== APP_ID || typeof backup.version !== 'number'){
    return { ok: false, reason: 'not-a-backup' };
  }

  // It's a backup, but with the wrong version
  if (backup.version > FORMAT_VERSION) {
    return { ok: false, reason: 'newer-version' };
  }

  const progress = backup.progress;

  // It looked like a backup, but it's missing the progress data, so it's not really a backup
  if (!progress || !isStringArray(progress.learnedWords) || !isStringArray(progress.completedEntries)) {
    return { ok: false, reason: 'not-a-backup' };
  }

  // All good, return the processed backup data
  return {
    ok: true,
    progress: {
      learnedWords: [...new Set(progress.learnedWords)],
      completedEntries: [...new Set(progress.completedEntries)],
    },
  };
}
