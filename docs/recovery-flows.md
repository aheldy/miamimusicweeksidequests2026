# Recovery Flows & State Management for SideQuests.io

## Overview
This document defines recovery strategies, retry logic, and state management patterns for handling failures gracefully in SideQuests.io.

---

## 1. Network Failure Recovery

### 1.1 Breadcrumb Submission Failure Flow

```mermaid
stateDiagram-v2
    [*] --> Submitting: User submits breadcrumb
    Submitting --> OptimisticUI: Show success immediately
    OptimisticUI --> BackgroundSync: Queue for sync
    
    BackgroundSync --> Retry1: Network error
    Retry1 --> Success: Connected
    Retry1 --> Retry2: Failed (wait 2s)
    
    Retry2 --> Success: Connected
    Retry2 --> Retry3: Failed (wait 5s)
    
    Retry3 --> Success: Connected
    Retry3 --> LocalStorage: Failed (wait 10s)
    
    LocalStorage --> ShowBanner: Persist locally
    ShowBanner --> ManualRetry: User taps "Retry"
    ShowBanner --> BackgroundRetry: App reopened
    
    ManualRetry --> BackgroundSync
    BackgroundRetry --> BackgroundSync
    
    Success --> [*]: Sync complete
```

**Implementation Details:**
```typescript
interface BreadcrumbSubmission {
  id: string;
  questId: string;
  breadcrumbIndex: number;
  data: BreadcrumbData;
  timestamp: number;
  retryCount: number;
  status: 'pending' | 'syncing' | 'synced' | 'failed';
}

class BreadcrumbSyncQueue {
  private queue: BreadcrumbSubmission[] = [];
  private readonly MAX_RETRIES = 3;
  private readonly RETRY_DELAYS = [0, 2000, 5000, 10000]; // ms
  
  async submit(breadcrumb: BreadcrumbData): Promise<void> {
    // 1. Show optimistic UI
    this.showOptimisticSuccess(breadcrumb);
    
    // 2. Add to queue
    const submission: BreadcrumbSubmission = {
      id: generateId(),
      ...breadcrumb,
      timestamp: Date.now(),
      retryCount: 0,
      status: 'pending'
    };
    this.queue.push(submission);
    await this.persistQueue();
    
    // 3. Attempt sync
    await this.processQueue();
  }
  
  private async processQueue(): Promise<void> {
    for (const submission of this.queue) {
      if (submission.status === 'synced') continue;
      
      submission.status = 'syncing';
      
      try {
        await this.syncToServer(submission);
        submission.status = 'synced';
        this.removeFromQueue(submission.id);
      } catch (error) {
        submission.retryCount++;
        
        if (submission.retryCount >= this.MAX_RETRIES) {
          submission.status = 'failed';
          this.showRetryBanner(submission);
        } else {
          // Schedule retry with exponential backoff
          const delay = this.RETRY_DELAYS[submission.retryCount];
          setTimeout(() => this.processQueue(), delay);
        }
      }
      
      await this.persistQueue();
    }
  }
  
  async retryFailed(): Promise<void> {
    this.queue
      .filter(s => s.status === 'failed')
      .forEach(s => {
        s.status = 'pending';
        s.retryCount = 0;
      });
    
    await this.processQueue();
  }
}
```

**Recovery Triggers:**
1. **Automatic:** On app open, network restoration event
2. **Manual:** User taps "Retry Now" in banner
3. **Background:** Service worker periodic sync (if PWA)

---

### 1.2 Quest Load Failure Flow

```mermaid
stateDiagram-v2
    [*] --> Loading: User opens quest
    Loading --> CheckCache: Network error
    Loading --> Success: Data loaded
    
    CheckCache --> ShowCached: Cache hit
    CheckCache --> ShowError: Cache miss
    
    ShowCached --> [*]: Display with "Offline" badge
    
    ShowError --> Retry: User taps "Retry"
    ShowError --> BrowseOther: User taps "View Other Quests"
    
    Retry --> Loading
    BrowseOther --> [*]
    Success --> [*]
```

**Cache Strategy:**
```typescript
class QuestCache {
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
  
  async getQuest(questId: string): Promise<Quest | null> {
    try {
      // Try network first
      const quest = await fetchQuestFromAPI(questId);
      await this.cacheQuest(quest);
      return quest;
    } catch (networkError) {
      // Fallback to cache
      const cached = await this.getCachedQuest(questId);
      
      if (cached && !this.isExpired(cached)) {
        this.showOfflineBadge();
        return cached.data;
      }
      
      throw new Error('Quest not available offline');
    }
  }
  
  private isExpired(cached: CachedQuest): boolean {
    return Date.now() - cached.timestamp > this.CACHE_DURATION;
  }
}
```

---

## 2. Permission Denial Recovery

### 2.1 Camera Permission Flow

```mermaid
stateDiagram-v2
    [*] --> CheckPermission: User wants to add photo
    CheckPermission --> RequestPermission: Not granted
    CheckPermission --> OpenCamera: Already granted
    
    RequestPermission --> ShowRationale: First denial
    RequestPermission --> OpenCamera: Granted
    RequestPermission --> ShowPermanentDenial: Permanently denied
    
    ShowRationale --> RequestAgain: User taps "Enable"
    ShowRationale --> FileUpload: User taps "Upload Instead"
    
    RequestAgain --> RequestPermission
    
    ShowPermanentDenial --> SettingsDeepLink: User taps "Open Settings"
    ShowPermanentDenial --> FileUpload: User taps "Upload Instead"
    
    SettingsDeepLink --> [*]: User navigates to settings
    FileUpload --> [*]: Alternative flow
    OpenCamera --> [*]: Photo captured
```

**Implementation:**
```typescript
class CameraPermissionHandler {
  async requestCameraAccess(): Promise<'granted' | 'denied' | 'fallback'> {
    // Check current state
    const permission = await navigator.permissions.query({ name: 'camera' });
    
    if (permission.state === 'granted') {
      return 'granted';
    }
    
    // Show rationale before requesting
    if (permission.state === 'prompt') {
      await this.showPermissionRationale();
    }
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop()); // Close immediately
      return 'granted';
    } catch (error) {
      if (error.name === 'NotAllowedError') {
        // User denied - offer fallback
        const choice = await this.showDenialDialog();
        
        if (choice === 'settings') {
          this.openSystemSettings();
          return 'denied';
        } else {
          return 'fallback'; // Use file upload
        }
      }
      
      throw error;
    }
  }
  
  private async showPermissionRationale(): Promise<void> {
    return new Promise(resolve => {
      showDialog({
        icon: '📷',
        headline: 'Camera access needed',
        explanation: 'To capture breadcrumb photos, we need camera permission.',
        primaryCTA: {
          label: 'Enable Camera',
          action: () => resolve()
        },
        secondaryCTA: {
          label: 'Upload from Gallery',
          action: () => resolve()
        }
      });
    });
  }
  
  private openSystemSettings(): void {
    // iOS Safari
    if (isIOSSafari()) {
      window.location.href = 'app-settings:';
    }
    // Android Chrome
    else if (isAndroidChrome()) {
      showDialog({
        headline: 'Enable in Settings',
        explanation: 'Open Settings → Site Settings → Camera → Allow'
      });
    }
  }
}
```

---

### 2.2 Location Permission Flow

```mermaid
stateDiagram-v2
    [*] --> CheckPermission: Quest requires location
    CheckPermission --> RequestPermission: Not granted
    CheckPermission --> VerifyProximity: Granted
    
    RequestPermission --> VerifyProximity: Granted
    RequestPermission --> OfferDegradedMode: Denied
    
    OfferDegradedMode --> ContinueWithout: User accepts
    OfferDegradedMode --> RequestAgain: User wants to enable
    
    RequestAgain --> RequestPermission
    ContinueWithout --> SkipProximityCheck: Disable verification
    
    VerifyProximity --> [*]: Location verified
    SkipProximityCheck --> [*]: Continue without verification
```

**Degraded Mode Handling:**
```typescript
interface QuestConfig {
  requiresLocation: boolean;
  locationOptional: boolean;
}

class LocationHandler {
  async handleLocationRequirement(config: QuestConfig): Promise<'verified' | 'skipped'> {
    const permission = await this.requestLocationPermission();
    
    if (permission === 'granted') {
      await this.verifyProximity();
      return 'verified';
    }
    
    if (config.locationOptional) {
      const choice = await this.offerDegradedMode();
      
      if (choice === 'continue') {
        this.disableProximityChecks();
        return 'skipped';
      }
    } else {
      throw new Error('Location required for this quest');
    }
  }
  
  private async offerDegradedMode(): Promise<'continue' | 'retry'> {
    return showDialog({
      icon: '📍',
      headline: 'Location optional',
      explanation: 'Location helps verify you\'re at the right spot, but you can still complete this quest without it.',
      primaryCTA: {
        label: 'Continue Without',
        action: () => 'continue'
      },
      secondaryCTA: {
        label: 'Enable Location',
        action: () => 'retry'
      }
    });
  }
}
```

---

## 3. Authentication Recovery

### 3.1 Session Expiration Flow

```mermaid
stateDiagram-v2
    [*] --> ActiveSession: User authenticated
    ActiveSession --> DetectExpiration: Token expires
    
    DetectExpiration --> SilentRefresh: Refresh token valid
    DetectExpiration --> PromptReauth: Refresh token invalid
    
    SilentRefresh --> ActiveSession: Success
    SilentRefresh --> PromptReauth: Failed
    
    PromptReauth --> SaveState: Show login dialog
    SaveState --> LoginFlow: User signs in
    SaveState --> SaveAndExit: User cancels
    
    LoginFlow --> RestoreState: Success
    RestoreState --> ActiveSession: Resume where left off
    
    SaveAndExit --> [*]: Progress saved locally
```

**Implementation:**
```typescript
class AuthSessionManager {
  private readonly TOKEN_REFRESH_THRESHOLD = 5 * 60 * 1000; // 5 min before expiry
  
  async ensureValidSession(): Promise<boolean> {
    const token = await this.getAccessToken();
    
    if (!token || this.isExpired(token)) {
      return await this.refreshSession();
    }
    
    // Proactive refresh if close to expiry
    if (this.isCloseToExpiry(token)) {
      this.refreshSession(); // Fire and forget
    }
    
    return true;
  }
  
  private async refreshSession(): Promise<boolean> {
    const refreshToken = await this.getRefreshToken();
    
    if (!refreshToken) {
      await this.promptReauthentication();
      return false;
    }
    
    try {
      const newTokens = await this.silentRefresh(refreshToken);
      await this.storeTokens(newTokens);
      return true;
    } catch (error) {
      await this.promptReauthentication();
      return false;
    }
  }
  
  private async promptReauthentication(): Promise<void> {
    // Save current state
    const currentState = await this.captureAppState();
    await this.persistState(currentState);
    
    // Show re-auth dialog
    const choice = await showDialog({
      icon: '🔐',
      headline: 'Session expired',
      explanation: 'Please sign in again to continue. Your progress is saved.',
      primaryCTA: {
        label: 'Sign In',
        action: () => 'signin'
      },
      secondaryCTA: {
        label: 'Save & Exit',
        action: () => 'exit'
      }
    });
    
    if (choice === 'signin') {
      await this.initiateLoginFlow(currentState);
    }
  }
  
  private async initiateLoginFlow(stateToRestore: AppState): Promise<void> {
    // After successful login, restore state
    this.onLoginSuccess(async () => {
      await this.restoreAppState(stateToRestore);
      this.navigateToRestoredLocation();
    });
  }
}
```

---

### 3.2 OAuth Flow Interruption Recovery

```mermaid
stateDiagram-v2
    [*] --> InitiateOAuth: User clicks "Sign In"
    InitiateOAuth --> OpenPopup: Redirect to provider
    
    OpenPopup --> PopupClosed: User closes popup
    OpenPopup --> NetworkError: Connection lost
    OpenPopup --> Success: Auth complete
    
    PopupClosed --> CleanState: Clear partial auth
    NetworkError --> CleanState
    
    CleanState --> ShowRetry: Offer retry
    ShowRetry --> InitiateOAuth: User retries
    ShowRetry --> ContinueGuest: User cancels
    
    Success --> [*]: User authenticated
    ContinueGuest --> [*]: Guest mode
```

**Implementation:**
```typescript
class OAuthFlowManager {
  private oauthWindow: Window | null = null;
  private readonly POPUP_TIMEOUT = 60000; // 60 seconds
  
  async initiateOAuthFlow(provider: string): Promise<'success' | 'cancelled' | 'error'> {
    // Clean any previous partial state
    await this.cleanPartialAuthState();
    
    // Open OAuth popup
    this.oauthWindow = this.openOAuthPopup(provider);
    
    return new Promise((resolve) => {
      // Monitor popup
      const checkInterval = setInterval(() => {
        if (this.oauthWindow?.closed) {
          clearInterval(checkInterval);
          clearTimeout(timeout);
          
          // Check if auth completed
          this.checkAuthCompletion().then(completed => {
            if (completed) {
              resolve('success');
            } else {
              this.handleIncompleteFlow();
              resolve('cancelled');
            }
          });
        }
      }, 500);
      
      // Timeout
      const timeout = setTimeout(() => {
        clearInterval(checkInterval);
        this.oauthWindow?.close();
        this.handleIncompleteFlow();
        resolve('error');
      }, this.POPUP_TIMEOUT);
      
      // Listen for success message
      window.addEventListener('message', (event) => {
        if (event.data.type === 'oauth_success') {
          clearInterval(checkInterval);
          clearTimeout(timeout);
          this.oauthWindow?.close();
          resolve('success');
        }
      });
    });
  }
  
  private async handleIncompleteFlow(): Promise<void> {
    await this.cleanPartialAuthState();
    
    const choice = await showDialog({
      icon: '🔄',
      headline: 'Sign in incomplete',
      explanation: 'Looks like something interrupted the sign-in process.',
      primaryCTA: {
        label: 'Try Again',
        action: () => 'retry'
      },
      secondaryCTA: {
        label: 'Continue as Guest',
        action: () => 'guest'
      }
    });
    
    if (choice === 'retry') {
      await this.initiateOAuthFlow(this.lastProvider);
    }
  }
  
  private async cleanPartialAuthState(): Promise<void> {
    // Remove any partial tokens or state
    await localStorage.removeItem('oauth_state');
    await localStorage.removeItem('partial_token');
  }
}
```

---

## 4. Data Integrity Recovery

### 4.1 Concurrent Update Conflict Resolution

```mermaid
stateDiagram-v2
    [*] --> LocalUpdate: User makes change
    LocalUpdate --> SyncToServer: Send update
    
    SyncToServer --> ConflictDetected: Server version newer
    SyncToServer --> Success: No conflict
    
    ConflictDetected --> CompareTimestamps: Check update times
    
    CompareTimestamps --> LocalNewer: Local is newer
    CompareTimestamps --> ServerNewer: Server is newer
    CompareTimestamps --> ManualResolve: Same timestamp
    
    LocalNewer --> OverwriteServer: Use local version
    ServerNewer --> OverwriteLocal: Use server version
    
    ManualResolve --> ShowConflictUI: User chooses
    ShowConflictUI --> OverwriteServer
    ShowConflictUI --> OverwriteLocal
    
    OverwriteServer --> NotifyUser: Show banner
    OverwriteLocal --> NotifyUser
    
    NotifyUser --> [*]
    Success --> [*]
```

**Implementation:**
```typescript
interface QuestState {
  questId: string;
  breadcrumbsCompleted: number[];
  lastUpdated: number;
  version: number;
}

class ConflictResolver {
  async syncQuestState(localState: QuestState): Promise<QuestState> {
    const serverState = await this.fetchServerState(localState.questId);
    
    // No conflict if versions match
    if (localState.version === serverState.version) {
      return await this.updateServer(localState);
    }
    
    // Conflict detected
    const resolution = this.resolveConflict(localState, serverState);
    
    if (resolution.strategy === 'manual') {
      return await this.promptUserResolution(localState, serverState);
    }
    
    // Automatic resolution
    const finalState = resolution.strategy === 'local' ? localState : serverState;
    
    await this.updateServer(finalState);
    
    this.showConflictNotification(resolution.strategy);
    
    return finalState;
  }
  
  private resolveConflict(
    local: QuestState, 
    server: QuestState
  ): { strategy: 'local' | 'server' | 'manual' } {
    // Last-write-wins based on timestamp
    const timeDiff = Math.abs(local.lastUpdated - server.lastUpdated);
    
    // If updates within 5 seconds, require manual resolution
    if (timeDiff < 5000) {
      return { strategy: 'manual' };
    }
    
    return {
      strategy: local.lastUpdated > server.lastUpdated ? 'local' : 'server'
    };
  }
  
  private async promptUserResolution(
    local: QuestState,
    server: QuestState
  ): Promise<QuestState> {
    const choice = await showDialog({
      icon: '⚠️',
      headline: 'Sync conflict detected',
      explanation: 'You made changes on multiple devices. Which version should we keep?',
      primaryCTA: {
        label: `This Device (${local.breadcrumbsCompleted.length} breadcrumbs)`,
        action: () => 'local'
      },
      secondaryCTA: {
        label: `Other Device (${server.breadcrumbsCompleted.length} breadcrumbs)`,
        action: () => 'server'
      }
    });
    
    return choice === 'local' ? local : server;
  }
}
```

---

### 4.2 Corrupted Local Storage Recovery

```mermaid
stateDiagram-v2
    [*] --> LoadLocalData: App starts
    LoadLocalData --> ValidateData: Data loaded
    
    ValidateData --> DataValid: Validation passed
    ValidateData --> DataCorrupted: Validation failed
    
    DataCorrupted --> AttemptRecovery: Try to repair
    
    AttemptRecovery --> PartialRecovery: Some data salvaged
    AttemptRecovery --> TotalLoss: Cannot recover
    
    PartialRecovery --> FetchFromServer: Sync from server
    TotalLoss --> FetchFromServer
    
    FetchFromServer --> RestoreState: Server data available
    FetchFromServer --> FreshStart: No server data
    
    RestoreState --> NotifyUser: Show recovery message
    FreshStart --> NotifyUser: Show fresh start message
    
    NotifyUser --> [*]
    DataValid --> [*]
```

**Implementation:**
```typescript
class LocalStorageRecovery {
  async loadQuestData(questId: string): Promise<QuestState | null> {
    try {
      const rawData = localStorage.getItem(`quest_${questId}`);
      
      if (!rawData) {
        return await this.fetchFromServer(questId);
      }
      
      const parsed = JSON.parse(rawData);
      
      // Validate structure
      if (!this.isValidQuestState(parsed)) {
        throw new Error('Invalid quest state structure');
      }
      
      return parsed;
      
    } catch (error) {
      console.error('Local storage corruption detected', error);
      
      // Attempt recovery
      return await this.recoverFromCorruption(questId);
    }
  }
  
  private async recoverFromCorruption(questId: string): Promise<QuestState | null> {
    // Try to fetch from server
    try {
      const serverState = await this.fetchFromServer(questId);
      
      if (serverState) {
        // Restore to local storage
        await this.saveToLocalStorage(serverState);
        
        this.showRecoveryNotification('restored');
        
        return serverState;
      }
    } catch (serverError) {
      // Server also unavailable
      this.showRecoveryNotification('fresh_start');
    }
    
    // Clear corrupted data
    localStorage.removeItem(`quest_${questId}`);
    
    return null;
  }
  
  private isValidQuestState(data: any): data is QuestState {
    return (
      typeof data === 'object' &&
      typeof data.questId === 'string' &&
      Array.isArray(data.breadcrumbsCompleted) &&
      typeof data.lastUpdated === 'number' &&
      typeof data.version === 'number'
    );
  }
  
  private showRecoveryNotification(type: 'restored' | 'fresh_start'): void {
    if (type === 'restored') {
      showDialog({
        icon: '🔧',
        headline: 'Data restored',
        explanation: 'We synced your quest data from the server.',
        primaryCTA: {
          label: 'Continue',
          action: () => {}
        }
      });
    } else {
      showDialog({
        icon: '🔧',
        headline: 'Starting fresh',
        explanation: 'We couldn\'t recover your local data, but your completed quests are safe on the server.',
        primaryCTA: {
          label: 'View My Quests',
          action: () => navigateTo('/my-quests')
        }
      });
    }
  }
}
```

---

## 5. State Persistence Patterns

### 5.1 Quest Progress Persistence

**Storage Strategy:**
```typescript
class QuestProgressManager {
  // Multi-layer persistence
  async saveProgress(questId: string, progress: QuestProgress): Promise<void> {
    // Layer 1: Memory (instant access)
    this.memoryCache.set(questId, progress);
    
    // Layer 2: Local Storage (survives page refresh)
    await this.saveToLocalStorage(questId, progress);
    
    // Layer 3: IndexedDB (larger storage, survives cache clear)
    await this.saveToIndexedDB(questId, progress);
    
    // Layer 4: Server (survives device loss)
    this.queueServerSync(questId, progress);
  }
  
  async loadProgress(questId: string): Promise<QuestProgress | null> {
    // Try layers in order of speed
    
    // Layer 1: Memory
    let progress = this.memoryCache.get(questId);
    if (progress) return progress;
    
    // Layer 2: Local Storage
    progress = await this.loadFromLocalStorage(questId);
    if (progress) {
      this.memoryCache.set(questId, progress);
      return progress;
    }
    
    // Layer 3: IndexedDB
    progress = await this.loadFromIndexedDB(questId);
    if (progress) {
      await this.saveToLocalStorage(questId, progress);
      this.memoryCache.set(questId, progress);
      return progress;
    }
    
    // Layer 4: Server
    progress = await this.fetchFromServer(questId);
    if (progress) {
      await this.saveToIndexedDB(questId, progress);
      await this.saveToLocalStorage(questId, progress);
      this.memoryCache.set(questId, progress);
      return progress;
    }
    
    return null;
  }
}
```

---

### 5.2 Offline Queue Management

**Queue Persistence:**
```typescript
interface QueuedAction {
  id: string;
  type: 'breadcrumb_submit' | 'quest_complete' | 'profile_update';
  payload: any;
  timestamp: number;
  retryCount: number;
  priority: number; // Higher = more important
}

class OfflineQueue {
  private queue: QueuedAction[] = [];
  
  async enqueue(action: Omit<QueuedAction, 'id' | 'timestamp' | 'retryCount'>): Promise<void> {
    const queuedAction: QueuedAction = {
      ...action,
      id: generateId(),
      timestamp: Date.now(),
      retryCount: 0
    };
    
    this.queue.push(queuedAction);
    
    // Sort by priority
    this.queue.sort((a, b) => b.priority - a.priority);
    
    // Persist to IndexedDB
    await this.persistQueue();
    
    // Try to process immediately
    this.processQueue();
  }
  
  private async processQueue(): Promise<void> {
    if (!navigator.onLine) {
      // Wait for connection
      window.addEventListener('online', () => this.processQueue(), { once: true });
      return;
    }
    
    for (const action of this.queue) {
      try {
        await this.executeAction(action);
        
        // Remove from queue on success
        this.queue = this.queue.filter(a => a.id !== action.id);
        await this.persistQueue();
        
      } catch (error) {
        action.retryCount++;
        
        if (action.retryCount >= 3) {
          // Move to failed queue
          await this.moveToFailedQueue(action);
          this.queue = this.queue.filter(a => a.id !== action.id);
        }
        
        await this.persistQueue();
      }
    }
  }
  
  async getQueueStatus(): Promise<{
    pending: number;
    failed: number;
    oldestTimestamp: number | null;
  }> {
    const failedQueue = await this.getFailedQueue();
    
    return {
      pending: this.queue.length,
      failed: failedQueue.length,
      oldestTimestamp: this.queue[0]?.timestamp || null
    };
  }
}
```

---

## 6. Instrumentation & Monitoring

### 6.1 Recovery Event Logging

```typescript
interface RecoveryEvent {
  eventType: 'recovery_initiated' | 'recovery_success' | 'recovery_failed';
  failureType: string;
  recoveryStrategy: string;
  outcome: 'success' | 'partial' | 'failed';
  duration: number;
  metadata: Record<string, any>;
}

class RecoveryLogger {
  logRecovery(event: RecoveryEvent): void {
    // Send to analytics
    analytics.track('recovery_flow', {
      ...event,
      timestamp: Date.now(),
      sessionId: this.getSessionId(),
      userId: this.getUserId()
    });
    
    // Log to console in dev
    if (process.env.NODE_ENV === 'development') {
      console.log('[Recovery]', event);
    }
    
    // Alert on repeated failures
    if (event.outcome === 'failed') {
      this.checkFailureRate(event.failureType);
    }
  }
  
  private checkFailureRate(failureType: string): void {
    const recentFailures = this.getRecentFailures(failureType, 5 * 60 * 1000); // Last 5 min
    
    if (recentFailures.length >= 3) {
      // Alert monitoring system
      this.sendAlert({
        severity: 'high',
        message: `Repeated ${failureType} failures`,
        count: recentFailures.length
      });
    }
  }
}
```

---

## 7. Testing Recovery Flows

### 7.1 Simulating Failures

```typescript
class FailureSimulator {
  // For testing only
  simulateNetworkFailure(duration: number = 5000): void {
    const originalFetch = window.fetch;
    
    window.fetch = async (...args) => {
      throw new Error('Simulated network failure');
    };
    
    setTimeout(() => {
      window.fetch = originalFetch;
    }, duration);
  }
  
  simulatePermissionDenial(permission: 'camera' | 'location'): void {
    const originalGetUserMedia = navigator.mediaDevices.getUserMedia;
    
    navigator.mediaDevices.getUserMedia = async () => {
      throw new DOMException('Permission denied', 'NotAllowedError');
    };
  }
  
  corruptLocalStorage(key: string): void {
    localStorage.setItem(key, 'corrupted{invalid:json');
  }
  
  simulateSessionExpiration(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }
}
```

### 7.2 Recovery Flow Test Checklist

**For Each Recovery Flow:**
- [ ] Failure triggers correctly
- [ ] User sees appropriate error message
- [ ] Recovery path is clear and accessible
- [ ] State is preserved during recovery
- [ ] Recovery completes successfully
- [ ] User can continue from where they left off
- [ ] Events are logged correctly
- [ ] No data loss occurs
- [ ] Works on slow networks (throttle to 3G)
- [ ] Works offline (airplane mode)
- [ ] Works across page refreshes
- [ ] Works across browser restarts

---

## Summary

### Key Recovery Principles
1. **Optimistic UI** - Show success immediately, sync in background
2. **Multi-layer persistence** - Memory → LocalStorage → IndexedDB → Server
3. **Graceful degradation** - Offer alternatives when primary path fails
4. **Clear communication** - Tell users what happened and what to do
5. **Automatic retry** - Attempt recovery without user intervention
6. **State preservation** - Never lose user progress
7. **Idempotency** - Safe to retry operations
8. **Comprehensive logging** - Track all recovery attempts

### Priority Recovery Flows
1. ✅ Breadcrumb submission failure (network)
2. ✅ Session expiration mid-quest
3. ✅ Camera permission denial
4. ✅ Quest load failure (offline)
5. ✅ Concurrent update conflicts
6. ✅ OAuth flow interruption
7. ✅ Local storage corruption
8. ✅ Offline queue management
