# SideQuests.io - Test Scenarios & Edge Cases

## Overview
This document enumerates critical edge cases, failure modes, and expected system behaviors for SideQuests.io. Each scenario includes the trigger condition, expected behavior, and recovery path.

---

## 1. QR Code Scanning Edge Cases

### 1.1 Duplicate QR Scan (Same Quest)
**Trigger:** User scans the same quest QR code multiple times

**Expected Behavior:**
- **First scan:** Load quest details, show "Start Quest" CTA
- **Subsequent scans (quest not started):** Same as first scan
- **Subsequent scans (quest in progress):** Show "Continue Quest" with current progress (X/Y breadcrumbs)
- **Subsequent scans (quest completed):** Show completion screen with timestamp, option to "View Quest Again" or "Find New Quests"

**Recovery Path:** None needed - idempotent operation

**Instrumentation:**
```
event: qr_scan_duplicate
properties: { quest_id, user_state: [new|in_progress|completed], scan_count }
```

---

### 1.2 Invalid QR Code
**Trigger:** User scans a QR code that doesn't match SideQuests format

**Expected Behavior:**
- Show error screen immediately (no loading state)
- Clear, friendly error message
- Provide escape hatch to home

**UI Copy:**
```
🔍 Hmm, this doesn't look like a SideQuest

This QR code isn't part of our quest network. 
Make sure you're scanning an official SideQuests.io code.

[← Back to Home]
```

**Recovery Path:** Single tap returns to home or quest list

**Instrumentation:**
```
event: qr_scan_invalid
properties: { scanned_data_hash, source_url }
```

---

### 1.3 Expired Quest QR Code
**Trigger:** User scans QR for a quest that has ended

**Expected Behavior:**
- Load quest details in read-only mode
- Show expiration notice prominently
- Display quest content but disable "Start Quest" action

**UI Copy:**
```
⏰ This Quest Has Ended

This quest ran from [start_date] to [end_date] and is no longer active.

[View Quest Details] [Find Active Quests →]
```

**Recovery Path:** Clear navigation to active quests

**Instrumentation:**
```
event: qr_scan_expired_quest
properties: { quest_id, expired_date, days_since_expiration }
```

---

### 1.4 Quest at Capacity
**Trigger:** User scans QR for a quest that has reached max participants

**Expected Behavior:**
- Show quest details with capacity notice
- Offer waitlist option if implemented, otherwise suggest similar quests

**UI Copy:**
```
🎯 Quest Full

This quest has reached maximum capacity ([X] adventurers).

[Join Waitlist] [Find Similar Quests]
```

**Instrumentation:**
```
event: quest_at_capacity
properties: { quest_id, capacity, waitlist_joined }
```

---

## 2. Breadcrumb Submission Edge Cases

### 2.1 Interrupted Submission (Network Drop Mid-Upload)
**Trigger:** Network connection lost while submitting breadcrumb (photo/text)

**Expected Behavior:**
- Show optimistic UI immediately (breadcrumb appears submitted)
- Queue submission in background with retry logic
- If retry fails after 3 attempts, show persistent banner

**UI Copy (Retry Banner):**
```
⚠️ Breadcrumb not saved yet
We're having trouble connecting. We'll keep trying.

[Retry Now] [Save as Draft]
```

**Recovery Path:**
1. Auto-retry with exponential backoff (0s, 2s, 5s)
2. Persist to local storage if all retries fail
3. Re-attempt on next app open or network restoration
4. Manual retry option always available

**Instrumentation:**
```
event: breadcrumb_submission_failed
properties: { 
  quest_id, 
  breadcrumb_index, 
  failure_reason: [network|timeout|server_error],
  retry_count,
  has_local_backup
}
```

---

### 2.2 Duplicate Breadcrumb Submission
**Trigger:** User submits same breadcrumb twice (e.g., double-tap, retry after success)

**Expected Behavior:**
- Backend deduplicates using idempotency key (quest_id + user_id + breadcrumb_index + timestamp_window)
- Second submission returns success but doesn't create duplicate
- UI shows single breadcrumb

**Recovery Path:** Silent deduplication, no user action needed

**Instrumentation:**
```
event: breadcrumb_duplicate_detected
properties: { quest_id, breadcrumb_index, original_timestamp }
```

---

### 2.3 Out-of-Order Breadcrumb Submission
**Trigger:** User tries to submit breadcrumb #3 before completing #2

**Expected Behavior:**
- Block submission with clear guidance
- Highlight next required breadcrumb
- Show progress map with locked future breadcrumbs

**UI Copy:**
```
🗺️ Complete Previous Breadcrumbs First

You need to complete breadcrumb #2 before unlocking this one.

[View Quest Map] [Go to Breadcrumb #2]
```

**Recovery Path:** Direct navigation to correct breadcrumb

**Instrumentation:**
```
event: breadcrumb_out_of_order_attempt
properties: { quest_id, attempted_index, current_index }
```

---

### 2.4 Photo Upload Failure (Large File)
**Trigger:** User uploads photo >10MB or unsupported format

**Expected Behavior:**
- Client-side validation before upload attempt
- Auto-compress images >5MB to target size
- Reject unsupported formats with helpful message

**UI Copy:**
```
📸 Photo Too Large

Your photo is [X]MB. We'll compress it to under 5MB.

[Compress & Upload] [Choose Different Photo]
```

**Recovery Path:** Automatic compression or re-selection

**Instrumentation:**
```
event: photo_upload_validation_failed
properties: { 
  original_size_mb, 
  format, 
  compression_attempted,
  final_outcome: [compressed|rejected|retried]
}
```

---

## 3. Network & Connectivity Edge Cases

### 3.1 Complete Offline Mode
**Trigger:** User opens app with no network connection

**Expected Behavior:**
- Show cached quest list (if previously loaded)
- Disable quest starting, enable viewing cached quests
- Show persistent offline indicator

**UI Copy:**
```
📡 You're Offline

You can view quests you've already loaded, but you'll need 
a connection to start new quests or submit breadcrumbs.

[View Cached Quests]
```

**Recovery Path:** Auto-refresh when connection restored

**Instrumentation:**
```
event: app_opened_offline
properties: { cached_quests_count, last_sync_timestamp }
```

---

### 3.2 Intermittent Connection (Flaky Network)
**Trigger:** Network drops in and out during quest

**Expected Behavior:**
- Implement aggressive caching strategy
- Queue all mutations (breadcrumbs, completions)
- Show real-time connection status indicator
- Sync queue when connection stabilizes

**UI Copy (Status Indicator):**
```
🟡 Weak Connection - Changes will sync when stable
```

**Recovery Path:** Automatic background sync with conflict resolution

**Instrumentation:**
```
event: network_instability_detected
properties: { 
  connection_drops_count, 
  queued_actions_count,
  sync_success_rate
}
```

---

### 3.3 API Timeout
**Trigger:** API request takes >10 seconds

**Expected Behavior:**
- Show loading state for up to 10s
- After timeout, show error with retry option
- Don't lose user input

**UI Copy:**
```
⏱️ This is Taking Longer Than Expected

The server isn't responding. Your progress is saved locally.

[Try Again] [Continue Offline]
```

**Recovery Path:** Retry with cached data, escalate to offline mode

**Instrumentation:**
```
event: api_timeout
properties: { 
  endpoint, 
  timeout_duration_ms, 
  retry_count,
  eventual_outcome: [success|failed|offline]
}
```

---

## 4. Permission & Access Edge Cases

### 4.1 Camera Permission Denied
**Trigger:** User denies camera access for breadcrumb photo

**Expected Behavior:**
- Show permission rationale before requesting
- If denied, offer alternative: file upload from gallery
- Provide clear instructions to re-enable in settings

**UI Copy:**
```
📷 Camera Access Needed

To capture breadcrumb photos, we need camera permission.

[Enable Camera] [Upload from Gallery Instead]

Already enabled? Check your browser settings.
```

**Recovery Path:** Fallback to file picker, settings deep link

**Instrumentation:**
```
event: camera_permission_denied
properties: { 
  breadcrumb_index, 
  fallback_used: [gallery|skipped],
  settings_opened
}
```

---

### 4.2 Location Permission Denied
**Trigger:** User denies location access for proximity verification

**Expected Behavior:**
- Degrade gracefully: allow quest without location verification
- Show warning that experience may be limited
- Option to enable later

**UI Copy:**
```
📍 Location Optional

Location helps verify you're at the right spot, but you can 
still complete this quest without it.

[Enable Location] [Continue Without Location]
```

**Recovery Path:** Quest continues without proximity checks

**Instrumentation:**
```
event: location_permission_denied
properties: { 
  quest_id, 
  proximity_verification_skipped,
  user_choice: [enable_later|continue_without]
}
```

---

### 4.3 Storage Quota Exceeded
**Trigger:** Browser storage full, can't cache quest data

**Expected Behavior:**
- Detect quota before critical operations
- Offer to clear old cached quests
- Warn before data loss

**UI Copy:**
```
💾 Storage Almost Full

Your browser storage is full. Clear old quest data to continue?

[Clear Completed Quests] [Manage Storage]
```

**Recovery Path:** Selective cache clearing, prioritize active quests

**Instrumentation:**
```
event: storage_quota_exceeded
properties: { 
  available_mb, 
  required_mb, 
  cached_quests_count,
  user_action: [cleared|cancelled]
}
```

---

## 5. Authentication & Session Edge Cases

### 5.1 Session Expiration Mid-Quest
**Trigger:** Auth token expires while user is completing quest

**Expected Behavior:**
- Detect expiration before mutation attempts
- Trigger silent refresh if refresh token valid
- If refresh fails, prompt re-auth without losing progress

**UI Copy:**
```
🔐 Session Expired

Please sign in again to continue. Your progress is saved.

[Sign In] [Save & Exit]
```

**Recovery Path:** Re-auth flow preserves quest state, resumes after login

**Instrumentation:**
```
event: session_expired_mid_quest
properties: { 
  quest_id, 
  breadcrumbs_completed, 
  refresh_attempted,
  progress_preserved
}
```

---

### 5.2 Partial Login (OAuth Failure)
**Trigger:** OAuth flow starts but doesn't complete (user closes popup, network drop)

**Expected Behavior:**
- Detect incomplete flow
- Clear partial auth state
- Allow retry without residual state issues

**UI Copy:**
```
🔄 Sign In Incomplete

Looks like something interrupted the sign-in process.

[Try Again] [Continue as Guest]
```

**Recovery Path:** Clean state reset, retry flow

**Instrumentation:**
```
event: oauth_flow_incomplete
properties: { 
  provider, 
  failure_stage: [popup_closed|network_error|timeout],
  retry_count
}
```

---

### 5.3 Account Suspended/Banned
**Trigger:** User account flagged for ToS violation

**Expected Behavior:**
- Block quest actions immediately
- Show clear suspension notice with reason (if appropriate)
- Provide appeal/contact option

**UI Copy:**
```
⚠️ Account Suspended

Your account has been temporarily suspended due to [reason].

[Learn More] [Contact Support]
```

**Recovery Path:** Support contact, appeal process

**Instrumentation:**
```
event: suspended_account_access_attempt
properties: { user_id, suspension_reason, attempted_action }
```

---

## 6. Quest Lifecycle Edge Cases

### 6.1 Quest Deleted While In Progress
**Trigger:** Quest creator deletes quest while user is mid-completion

**Expected Behavior:**
- Allow user to finish current session
- Mark quest as "archived" after completion
- Don't show in active quests list

**UI Copy:**
```
📦 Quest Archived

This quest is no longer available, but you can still view 
your progress and completion.

[View My Progress] [Find New Quests]
```

**Recovery Path:** Read-only access to completed data

**Instrumentation:**
```
event: quest_deleted_mid_progress
properties: { 
  quest_id, 
  breadcrumbs_completed, 
  completion_allowed,
  user_notified
}
```

---

### 6.2 Quest Content Updated Mid-Progress
**Trigger:** Quest creator updates breadcrumb requirements while user is active

**Expected Behavior:**
- Lock user to version they started
- Show notice about updates on next quest start
- Don't invalidate current progress

**UI Copy (on completion):**
```
✨ Quest Updated

This quest has been updated since you started. Your completion 
is based on the original version.

[View Updated Version]
```

**Recovery Path:** Version locking, no action required

**Instrumentation:**
```
event: quest_updated_mid_progress
properties: { 
  quest_id, 
  user_version, 
  latest_version, 
  changes_summary
}
```

---

### 6.3 Simultaneous Completion Attempt
**Trigger:** User completes quest on multiple devices simultaneously

**Expected Behavior:**
- First completion wins (timestamp-based)
- Second attempt recognizes completion, shows success
- No duplicate rewards/achievements

**UI Copy:**
```
🎉 Quest Already Completed!

You completed this quest on another device. Great work!

[View Completion] [Start New Quest]
```

**Recovery Path:** Deduplication at backend, consistent state across devices

**Instrumentation:**
```
event: duplicate_completion_attempt
properties: { 
  quest_id, 
  device_1_timestamp, 
  device_2_timestamp, 
  time_diff_ms
}
```

---

## 7. Data Integrity Edge Cases

### 7.1 Corrupted Local Storage
**Trigger:** Browser storage data becomes corrupted

**Expected Behavior:**
- Detect corruption on app load
- Attempt recovery from server
- If unrecoverable, clear and re-sync

**UI Copy:**
```
🔧 Syncing Your Data

We're refreshing your quest data to fix a sync issue.

[Loading...]
```

**Recovery Path:** Server-side state is source of truth, full re-sync

**Instrumentation:**
```
event: local_storage_corruption_detected
properties: { 
  corruption_type, 
  recovery_attempted, 
  data_loss: [none|partial|full]
}
```

---

### 7.2 Race Condition (Concurrent Updates)
**Trigger:** User updates quest state on two devices within seconds

**Expected Behavior:**
- Last-write-wins with timestamp resolution
- Merge non-conflicting changes
- Flag conflicts for user review if critical

**UI Copy (if conflict detected):**
```
⚠️ Sync Conflict Detected

You made changes on multiple devices. We've kept the most 
recent version.

[Review Changes] [Dismiss]
```

**Recovery Path:** Automatic conflict resolution with user notification

**Instrumentation:**
```
event: concurrent_update_conflict
properties: { 
  quest_id, 
  device_1_timestamp, 
  device_2_timestamp,
  resolution_strategy: [last_write|merge|manual]
}
```

---

## 8. Performance Edge Cases

### 8.1 Slow Device (Low-End Mobile)
**Trigger:** App runs on device with limited CPU/RAM

**Expected Behavior:**
- Reduce animation complexity
- Lazy load images aggressively
- Prioritize core functionality over polish

**Instrumentation:**
```
event: low_performance_device_detected
properties: { 
  device_memory_gb, 
  cpu_cores, 
  performance_mode_enabled
}
```

---

### 8.2 Large Quest (50+ Breadcrumbs)
**Trigger:** User loads quest with many breadcrumbs

**Expected Behavior:**
- Paginate breadcrumb list
- Lazy load breadcrumb details
- Virtualize long lists

**Instrumentation:**
```
event: large_quest_loaded
properties: { 
  quest_id, 
  breadcrumb_count, 
  load_time_ms,
  virtualization_enabled
}
```

---

## 9. Browser-Specific Edge Cases

### 9.1 iOS Safari Private Mode
**Trigger:** User accesses app in Safari Private Browsing

**Expected Behavior:**
- Detect private mode
- Warn about limited storage
- Offer to open in normal mode

**UI Copy:**
```
🔒 Private Browsing Detected

Some features may not work properly in private mode. 
For the best experience, open in normal browsing mode.

[Continue Anyway] [Learn More]
```

**Instrumentation:**
```
event: private_browsing_detected
properties: { browser, user_choice: [continue|exit] }
```

---

### 9.2 Browser Back Button During Quest
**Trigger:** User presses back button mid-breadcrumb submission

**Expected Behavior:**
- Prevent accidental navigation with confirmation
- Save draft state before navigation
- Restore state on return

**UI Copy:**
```
⚠️ Leave Quest?

Your progress is saved, but unsaved changes to this 
breadcrumb will be lost.

[Stay] [Leave]
```

**Recovery Path:** State preservation, easy return

**Instrumentation:**
```
event: navigation_interrupted_quest
properties: { 
  quest_id, 
  breadcrumb_index, 
  unsaved_changes,
  user_choice: [stayed|left]
}
```

---

## Summary: Critical Failure Modes

### Priority 1 (Must Handle Gracefully)
1. ✅ Network drops during breadcrumb submission
2. ✅ Duplicate QR scans
3. ✅ Session expiration mid-quest
4. ✅ Camera permission denial
5. ✅ Quest expiration

### Priority 2 (Should Handle Well)
6. ✅ Invalid QR codes
7. ✅ Concurrent device usage
8. ✅ Storage quota exceeded
9. ✅ API timeouts
10. ✅ Quest deletion mid-progress

### Priority 3 (Nice to Have)
11. ✅ Private browsing mode
12. ✅ Low-end device performance
13. ✅ Browser back button
14. ✅ Large quest handling
15. ✅ Corrupted local storage

---

## Next Steps
1. Implement error boundary components for each scenario
2. Create error message component library with approved copy
3. Set up instrumentation events in analytics platform
4. Build automated tests for top 10 scenarios
5. Create runbook for support team with recovery procedures
