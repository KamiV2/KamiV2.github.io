"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import Pager, { type PagerDocument } from "@/components/Pager";
import { closest } from "@/lib/closest";
import { commands, welcome, type CommandResult } from "./commands";
import styles from "./Terminal.module.css";

type Entry = { id: number; input: string; output: ReactNode };

const commandNames = commands.map((c) => c.name);

function notFound(input: string) {
  const suggestion = closest(input, commandNames);
  return suggestion
    ? `Command not found. Did you mean '${suggestion}'?`
    : "Command not found. Type 'help' for a list of commands.";
}

const Prompt = () => (
  <b>
    <span>root</span>@kamiv2$
  </b>
);

export default function Terminal() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, input: "welcome", output: welcome }]);
  const [input, setInput] = useState("");
  const [document, setDocument] = useState<PagerDocument | null>(null);
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Previously entered commands, for ↑/↓ recall. Survives `clear`.
  const past = useRef<string[]>([]);
  const recall = useRef(0);

  useEffect(() => {
    endRef.current?.scrollIntoView();
  }, [entries, document]);

  const setOutput = (id: number, output: ReactNode) =>
    setEntries((all) => all.map((e) => (e.id === id ? { ...e, output } : e)));

  const apply = (id: number, result: CommandResult) => {
    switch (result.type) {
      case "print":
        return setOutput(id, result.output);
      case "open":
        return setDocument(result.document);
      case "navigate":
        return router.push(result.href);
      case "clear":
        return setEntries([]);
    }
  };

  const run = async (raw: string) => {
    const name = raw.trim();
    past.current.push(name);
    recall.current = past.current.length;

    const id = nextId.current++;
    const command = commands.find((c) => c.name === name);
    setEntries((all) => [...all, { id, input: name, output: command ? null : notFound(name) }]);
    if (command) apply(id, await command.run());
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) run(input);
    setInput("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const n = past.current.length;
    recall.current = Math.max(0, Math.min(n, recall.current + (e.key === "ArrowUp" ? -1 : 1)));
    setInput(past.current[recall.current] ?? "");
  };

  if (document) {
    return (
      <div className={styles.terminal}>
        <Pager {...document} onClose={() => setDocument(null)} />
      </div>
    );
  }

  return (
    <div className={styles.terminal} onClick={() => inputRef.current?.focus()}>
      <div className={styles.output}>
        {entries.map((entry) => (
          <div key={entry.id}>
            <div>
              <Prompt /> {entry.input}
            </div>
            <div>{entry.output}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form className={styles.form} onSubmit={onSubmit}>
        <label htmlFor="terminal-input">
          <Prompt />{" "}
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          className={styles.input}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
