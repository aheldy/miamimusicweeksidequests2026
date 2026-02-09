# Error Messaging Guidelines for miamisidequests.io

## Tone & Voice Principles

### Core Principles
1. **Friendly, Not Cutesy** - Be warm but professional
2. **Clear, Not Technical** - Avoid jargon, explain in plain language
3. **Helpful, Not Apologetic** - Focus on solutions, not blame
4. **Brief, Not Terse** - Respect mobile screen space while being complete

### Voice Characteristics
- **Adventurous but grounded** - Match the quest theme without being silly
- **Empowering** - User is in control, we're their guide
- **Honest** - Don't hide problems, explain them clearly
- **Action-oriented** - Always provide next steps

---

## Error Message Structure

### Standard Template
```
[Emoji Icon] [Clear Headline]

[Brief explanation of what happened and why]

[Primary CTA] [Secondary CTA]

[Optional: Additional help link]
```

### Component Breakdown

#### 1. Emoji Icon
- **Purpose:** Quick visual recognition of error type
- **Guidelines:** 
  - Use sparingly (one per message)
  - Choose universally understood symbols
  - Avoid ambiguous or culturally specific emojis

**Recommended Icons:**
- ⚠️ Warning/Caution
- 🔍 Search/Not Found
- 📡 Network/Connectivity
- 🔐 Security/Auth
- 📷 Camera/Media
- 📍 Location
- ⏰ Time/Expiration
- 💾 Storage
- 🔧 Technical Issue

#### 2. Headline (4-6 words)
- **Purpose:** Immediate understanding of the problem
- **Guidelines:**
  - Use sentence case, not title case
  - No period at end
  - Avoid "Error" or "Oops" - be specific
  - State the problem, not the symptom

**Good Examples:**
- "Quest has ended"
- "Camera access needed"
- "Connection lost"

**Bad Examples:**
- "Error 404" (too technical)
- "Oops! Something went wrong" (too vague)
- "We couldn't complete your request" (passive voice)

#### 3. Explanation (1-2 sentences, max 120 characters)
- **Purpose:** Context and reassurance
- **Guidelines:**
  - Explain what happened in user terms
  - If data is safe, say so explicitly
  - Avoid blame ("you did X wrong")
  - Use active voice

**Good Examples:**
- "This quest ended on [date] and is no longer accepting new participants."
- "We need camera permission to capture breadcrumb photos."
- "Your progress is saved locally. We'll sync when you're back online."

**Bad Examples:**
- "The server returned a 500 error." (technical)
- "You didn't enable permissions." (blaming)
- "An unexpected error occurred." (vague)

#### 4. Call-to-Action Buttons
- **Primary CTA:** Main recovery action (bold, prominent)
- **Secondary CTA:** Alternative or escape hatch (subtle)

**Guidelines:**
- Use action verbs ("Try Again", "Enable Camera")
- Be specific ("Go to Settings" not "Fix This")
- Primary CTA on right (iOS convention)
- Max 2 buttons to avoid decision paralysis

---

## Error Categories & Copy Templates

### 1. Network Errors

#### Complete Offline
```
📡 You're offline

You can view quests you've already loaded, but you'll need a connection to start new quests or submit breadcrumbs.

[View Cached Quests]
```

#### Intermittent Connection
```
📡 Weak connection detected

Your changes are saved locally and will sync when your connection improves.

[Continue] [View Sync Status]
```

#### API Timeout
```
⏱️ This is taking longer than expected

The server isn't responding. Your progress is saved locally.

[Try Again] [Continue Offline]
```

#### Failed to Load Quest
```
📡 Couldn't load quest

Check your connection and try again. If the problem continues, this quest may no longer be available.

[Retry] [View Other Quests]
```

---

### 2. Permission Errors

#### Camera Denied
```
📷 Camera access needed

To capture breadcrumb photos, we need camera permission.

[Enable Camera] [Upload from Gallery]

Already enabled? Check your browser settings.
```

#### Location Denied
```
📍 Location optional

Location helps verify you're at the right spot, but you can still complete this quest without it.

[Enable Location] [Continue Without]
```

#### Notification Denied
```
🔔 Notifications disabled

Enable notifications to get updates when new quests are nearby.

[Enable Notifications] [Maybe Later]
```

#### Storage Quota Exceeded
```
💾 Storage almost full

Your browser storage is full. Clear old quest data to continue.

[Clear Completed Quests] [Manage Storage]
```

---

### 3. QR Code Errors

#### Invalid QR Code
```
🔍 This isn't a SideQuest

This QR code isn't part of our quest network. Make sure you're scanning an official SideQuests.io code.

[Scan Again] [← Back to Home]
```

#### Expired Quest
```
⏰ This quest has ended

This quest ran from [start_date] to [end_date] and is no longer active.

[View Quest Details] [Find Active Quests →]
```

#### Quest at Capacity
```
🎯 Quest full

This quest has reached maximum capacity ([X] adventurers).

[Join Waitlist] [Find Similar Quests]
```

#### Malformed QR Data
```
🔍 Invalid quest code

This QR code appears damaged or incomplete. Try scanning again in better lighting.

[Scan Again] [Enter Code Manually]
```

---

### 4. Authentication Errors

#### Session Expired
```
🔐 Session expired

Please sign in again to continue. Your progress is saved.

[Sign In] [Save & Exit]
```

#### Login Failed
```
🔐 Sign in failed

We couldn't sign you in. Check your credentials and try again.

[Try Again] [Reset Password]
```

#### OAuth Interrupted
```
🔄 Sign in incomplete

Looks like something interrupted the sign-in process.

[Try Again] [Continue as Guest]
```

#### Account Suspended
```
⚠️ Account suspended

Your account has been temporarily suspended. Contact support for details.

[Contact Support] [Learn More]
```

---

### 5. Data & Submission Errors

#### Breadcrumb Upload Failed
```
⚠️ Breadcrumb not saved yet

We're having trouble connecting. We'll keep trying in the background.

[Retry Now] [Save as Draft]
```

#### Photo Upload Failed
```
📸 Photo upload failed

Your photo couldn't be uploaded. Check your connection and try again.

[Retry Upload] [Choose Different Photo]
```

#### Photo Too Large
```
📸 Photo too large

Your photo is [X]MB. We'll compress it to under 5MB.

[Compress & Upload] [Choose Different Photo]
```

#### Out of Order Breadcrumb
```
🗺️ Complete previous breadcrumbs first

You need to complete breadcrumb #[X] before unlocking this one.

[View Quest Map] [Go to Breadcrumb #[X]]
```

#### Duplicate Submission Detected
```
✅ Already submitted

You've already submitted this breadcrumb. Your progress is saved.

[Continue Quest] [View Progress]
```

---

### 6. Quest State Errors

#### Quest Deleted
```
📦 Quest archived

This quest is no longer available, but you can still view your progress and completion.

[View My Progress] [Find New Quests]
```

#### Quest Updated
```
✨ Quest updated

This quest has been updated since you started. Your completion is based on the original version.

[View Updated Version] [Continue]
```

#### Already Completed
```
🎉 Quest already completed

You completed this quest on [date]. Want to try it again or find a new adventure?

[View Completion] [Find New Quests]
```

---

### 7. Browser & Device Errors

#### Private Browsing Mode
```
🔒 Private browsing detected

Some features may not work properly in private mode. For the best experience, open in normal browsing mode.

[Continue Anyway] [Learn More]
```

#### Unsupported Browser
```
🌐 Browser not fully supported

Some features may not work in this browser. For the best experience, use Chrome, Safari, or Firefox.

[Continue Anyway] [Learn More]
```

#### Low Storage Warning
```
💾 Storage running low

You may not be able to save new quest data. Consider clearing completed quests.

[Clear Old Data] [Continue]
```

---

### 8. Navigation & State Errors

#### Unsaved Changes Warning
```
⚠️ Leave quest?

Your progress is saved, but unsaved changes to this breadcrumb will be lost.

[Stay] [Leave]
```

#### Sync Conflict
```
⚠️ Sync conflict detected

You made changes on multiple devices. We've kept the most recent version.

[Review Changes] [Dismiss]
```

#### Data Corruption
```
🔧 Syncing your data

We're refreshing your quest data to fix a sync issue. This will just take a moment.

[Loading...]
```

---

## Mobile-Specific Considerations

### Screen Size Constraints
- **Headline:** Max 40 characters
- **Body:** Max 120 characters
- **CTA text:** Max 20 characters per button
- Test on iPhone SE (smallest common viewport)

### Touch Targets
- **Minimum button size:** 44x44px (iOS guideline)
- **Spacing between CTAs:** 16px minimum
- **Avoid edge placement:** 16px margin from screen edges

### Readability
- **Font size:** Minimum 16px for body text
- **Line height:** 1.5 for body text
- **Contrast ratio:** 4.5:1 minimum (WCAG AA)

---

## Accessibility Guidelines

### Screen Reader Support
- Use semantic HTML (`<dialog>`, `<button>`)
- Include `aria-live="polite"` for non-critical errors
- Include `aria-live="assertive"` for critical errors
- Provide `aria-describedby` linking headline to explanation

### Keyboard Navigation
- Ensure all CTAs are keyboard accessible
- Set logical tab order (primary CTA first)
- Support ESC key to dismiss non-critical errors

### Color Independence
- Don't rely solely on color to convey error state
- Use icons + text + position
- Ensure sufficient contrast in all themes

---

## Internationalization Considerations

### Translation-Friendly Copy
- Avoid idioms and cultural references
- Keep sentences simple (subject-verb-object)
- Don't embed variables mid-sentence when possible

**Good:**
```
Quest ended on [date]
```

**Bad (hard to translate):**
```
This quest, which ended on [date], is no longer available
```

### Variable Handling
- Use ICU MessageFormat for plurals
- Support RTL languages (Arabic, Hebrew)
- Test with 30% longer text (German expansion)

---

## Error Logging & Instrumentation

### What to Log
For every error shown to user, log:
```javascript
{
  error_id: "unique_error_instance_id",
  error_type: "network_timeout",
  error_category: "network",
  user_action: "breadcrumb_submission",
  context: {
    quest_id: "...",
    breadcrumb_index: 3,
    network_type: "4g",
    // ... relevant context
  },
  user_choice: "retry" | "dismiss" | "alternative_action",
  timestamp: "ISO8601",
  session_id: "...",
  user_id: "..." // if authenticated
}
```

### Error Tracking Priorities
1. **P0 (Critical):** Errors blocking core flows (quest start, breadcrumb submit)
2. **P1 (High):** Errors with no clear recovery path
3. **P2 (Medium):** Errors with workarounds
4. **P3 (Low):** Informational warnings

---

## Testing Error Messages

### Checklist for Every Error
- [ ] Tested on iPhone SE (smallest viewport)
- [ ] Tested on Android Chrome
- [ ] Tested with screen reader (VoiceOver/TalkBack)
- [ ] Tested with 200% zoom
- [ ] Tested in dark mode
- [ ] Verified emoji renders on target platforms
- [ ] Verified CTAs are tappable (44x44px minimum)
- [ ] Verified copy is under character limits
- [ ] Verified translations fit (if applicable)
- [ ] Verified error is logged correctly

### User Testing Questions
1. "What happened?" (test clarity)
2. "What should you do next?" (test actionability)
3. "Is your data safe?" (test reassurance)
4. "How do you feel?" (test tone)

---

## Error Message Component Library

### React Component Structure
```typescript
interface ErrorMessageProps {
  type: 'network' | 'permission' | 'auth' | 'data' | 'quest' | 'browser';
  severity: 'critical' | 'high' | 'medium' | 'low';
  icon: string; // emoji
  headline: string;
  explanation: string;
  primaryCTA: {
    label: string;
    action: () => void;
  };
  secondaryCTA?: {
    label: string;
    action: () => void;
  };
  helpLink?: string;
  dismissible?: boolean;
  autoLog?: boolean; // default true
}
```

### Usage Example
```tsx
<ErrorMessage
  type="network"
  severity="high"
  icon="📡"
  headline="Connection lost"
  explanation="Your progress is saved. We'll sync when you're back online."
  primaryCTA={{
    label: "Retry Now",
    action: () => retrySync()
  }}
  secondaryCTA={{
    label: "Continue Offline",
    action: () => dismissError()
  }}
  autoLog={true}
/>
```

---

## Quick Reference: Error Copy Dos & Don'ts

### ✅ DO
- Use active voice ("We couldn't connect" not "Connection failed")
- Explain what happened in user terms
- Provide clear next steps
- Reassure about data safety when relevant
- Use consistent terminology
- Test on actual devices
- Include recovery paths

### ❌ DON'T
- Use technical jargon (HTTP 500, null pointer)
- Blame the user ("You didn't...")
- Be vague ("Something went wrong")
- Use ALL CAPS or excessive punctuation!!!
- Hide errors silently
- Provide dead-end messages with no action
- Use humor for critical errors

---

## Appendix: Error Code Reference

### Internal Error Codes (for logging, not user-facing)

#### Network (NET-xxx)
- `NET-001`: Complete offline
- `NET-002`: API timeout
- `NET-003`: Failed request (4xx)
- `NET-004`: Server error (5xx)
- `NET-005`: DNS resolution failure

#### Permission (PER-xxx)
- `PER-001`: Camera denied
- `PER-002`: Location denied
- `PER-003`: Notification denied
- `PER-004`: Storage quota exceeded

#### Authentication (AUTH-xxx)
- `AUTH-001`: Session expired
- `AUTH-002`: Invalid credentials
- `AUTH-003`: OAuth flow interrupted
- `AUTH-004`: Account suspended
- `AUTH-005`: Token refresh failed

#### Data (DATA-xxx)
- `DATA-001`: Upload failed
- `DATA-002`: Validation error
- `DATA-003`: Duplicate submission
- `DATA-004`: Out of order submission
- `DATA-005`: Corrupted local storage

#### Quest (QUEST-xxx)
- `QUEST-001`: Quest not found
- `QUEST-002`: Quest expired
- `QUEST-003`: Quest at capacity
- `QUEST-004`: Quest deleted
- `QUEST-005`: Invalid QR code

#### Browser (BROWSER-xxx)
- `BROWSER-001`: Unsupported browser
- `BROWSER-002`: Private browsing mode
- `BROWSER-003`: Storage unavailable
- `BROWSER-004`: Feature not supported

---

## Maintenance & Updates

### Review Schedule
- **Monthly:** Review error frequency logs
- **Quarterly:** User test top 5 most common errors
- **After major release:** Audit all error messages for consistency

### Update Process
1. Identify error needing update
2. Draft new copy following guidelines
3. Review with UX writer
4. A/B test if changing critical error
5. Update component library
6. Update this documentation
7. Deploy and monitor

---

## Support Escalation

### When to Show "Contact Support"
- User has tried recovery path 3+ times
- Error is critical and blocking with no workaround
- Account-level issues (suspension, billing)
- Data loss or corruption

### Support Link Template
```
[Contact Support] → mailto:support@miamisidequests.io?subject=Error%20[ERROR_CODE]&body=[Pre-filled context]
```

Include in email:
- Error code
- User ID (if authenticated)
- Quest ID (if relevant)
- Timestamp
- Device/browser info
