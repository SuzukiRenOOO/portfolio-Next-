import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const COUNTER_FILE = path.resolve(process.cwd(), "visitor-counter.json");

function readCounter() {
  try {
    const data = fs.readFileSync(COUNTER_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return { today: 0, yesterday: 0, lastDate: "" };
  }
}

function writeCounter(counter: any) {
  fs.writeFileSync(COUNTER_FILE, JSON.stringify(counter));
}

export async function GET() {
  const counter = readCounter();
  return NextResponse.json(counter);
}

export async function POST() {
  const counter = readCounter();
  const today = new Date().toISOString().slice(0, 10);

  if (counter.lastDate !== today) {
    counter.yesterday = counter.today;
    counter.today = 1;
    counter.lastDate = today;
  } else {
    counter.today += 1;
  }

  writeCounter(counter);
  return NextResponse.json(counter);
} 