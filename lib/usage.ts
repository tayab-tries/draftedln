import fs from "fs";
import path from "path";

export type UsageUser = {
  userId: string;
  generationCount: number;
  createdAt: string;
  updatedAt: string;
};

type UsageStore = Record<string, UsageUser>;

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "usage.json");

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({}, null, 2), "utf8");
  }
}

function readStore(): UsageStore {
  ensureStore();

  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStore(store: UsageStore) {
  ensureStore();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
}

export function getOrCreateUsageUser(userId: string): UsageUser {
  const store = readStore();
  const existing = store[userId];

  if (existing) return existing;

  const now = new Date().toISOString();
  const user: UsageUser = {
    userId,
    generationCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  store[userId] = user;
  writeStore(store);
  return user;
}

export function incrementGenerationCount(userId: string): UsageUser {
  const store = readStore();
  const current = store[userId] ?? getOrCreateUsageUser(userId);

  const updated: UsageUser = {
    ...current,
    generationCount: current.generationCount + 1,
    updatedAt: new Date().toISOString(),
  };

  store[userId] = updated;
  writeStore(store);
  return updated;
}
