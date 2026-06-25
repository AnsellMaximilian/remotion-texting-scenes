# Remotion Texting Scene Generator — End Goal

## Objective

Build a reusable Remotion system that generates convincing phone-texting scenes from structured conversation data.

The system should let us create a new scene by changing only the input script, without rewriting animation or UI code.

---

## Example Input

```ts
const scene = {
  contact: {
    name: "Sarah",
    status: "online",
  },
  actions: [
    { type: "type", text: "Are you still coming tonight?" },
    { type: "pause", durationMs: 800 },
    { type: "backspace", characters: 15 },
    { type: "type", text: "free tonight?" },
    { type: "send" },
    { type: "pause", durationMs: 1200 },
    { type: "typing-indicator", durationMs: 1600 },
    { type: "receive", text: "Yeah. What time?" },
  ],
};
```

---

## Expected Output

A vertical video, typically `1080 × 1920`, showing:

- A phone-style messaging interface
- Text appearing character by character
- Natural pauses while typing
- Backspacing and corrections
- Sent and received message bubbles
- Typing indicators
- Automatic conversation scrolling
- Optional timestamps, read receipts, avatars, and status text
- Optional typing, sent, and received sound effects

---

## Core Architecture

```text
Conversation script
        ↓
Timeline compiler
        ↓
State at the current frame
        ↓
Reusable React messaging UI
        ↓
Rendered Remotion video
```

### Conversation Script

Describes what happens:

- Type text
- Pause
- Delete characters
- Send a message
- Receive a message
- Show a typing indicator

### Timeline Compiler

Converts human-friendly actions into exact frame ranges.

It is responsible for:

- Converting milliseconds to frames
- Calculating typing and backspacing duration
- Tracking draft text
- Tracking sent and received messages
- Calculating the total video duration

### Frame State

For any video frame, the engine should be able to determine:

```ts
{
  draftText: string;
  messages: Message[];
  typingIndicatorVisible: boolean;
  cursorVisible: boolean;
}
```

### Messaging UI

The React components only render the supplied frame state.

They should not contain conversation-specific logic.

---

## Reusability Requirement

Creating a new texting scene should require only a new scene file:

```text
src/scenes/
├── scene-001.ts
├── scene-002.ts
└── scene-003.ts
```

The same renderer, timeline engine, animations, and UI should work for every scene.

---

## Visual Customization

The system should support theme presets without changing the conversation engine:

```ts
theme: "minimal" | "dark" | "cinematic";
```

Themes may control:

- Background
- Bubble colors
- Typography
- Header design
- Composer appearance
- Read receipts
- Status bar
- Keyboard visibility

The initial version should use a fictional but familiar messaging design rather than copying one specific application exactly.

---

## Suggested Project Structure

```text
src/
├── Root.tsx
├── compositions/
│   └── TextingVideo.tsx
├── texting/
│   ├── PhoneScreen.tsx
│   ├── ConversationHeader.tsx
│   ├── MessageList.tsx
│   ├── MessageBubble.tsx
│   ├── MessageComposer.tsx
│   └── TypingIndicator.tsx
├── timeline/
│   ├── compileTimeline.ts
│   ├── getStateAtFrame.ts
│   ├── calculateDuration.ts
│   └── types.ts
├── scenes/
│   ├── scene-001.ts
│   └── scene-002.ts
├── themes/
│   ├── minimal.ts
│   ├── dark.ts
│   └── cinematic.ts
└── assets/
    ├── avatars/
    └── sounds/
```

---

## Definition of Done

The first complete version is successful when:

1. A conversation can be defined entirely as structured data.
2. Typing, pausing, backspacing, sending, receiving, and typing indicators work.
3. The total video duration is calculated automatically.
4. Long conversations scroll correctly.
5. A different scene can be rendered without modifying the renderer.
6. The result can be previewed in Remotion Studio and rendered to MP4.

The central success criterion is:

> Replace the scene input, run the render, and get a convincing new texting video without changing the animation engine or messaging components.

---

## Future Extensions

After the core system is stable, it may later support:

- Images, voice notes, and reactions
- Multiple contacts or group chats
- Automatic typo generation
- Preset typing personalities
- Camera zooms and cinematic framing
- JSON-based scene input
- Batch rendering
- A visual scene editor using Remotion Player

These are secondary. The first priority is a clean, reusable conversation engine.
