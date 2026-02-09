# Instrumentation & Logging Strategy for SideQuests.io

## Overview
This document defines the instrumentation strategy for tracking edge cases, failures, and recovery flows in SideQuests.io. The goal is to detect issues early, understand user impact, and continuously improve reliability.

---

## 1. Event Taxonomy

### 1.1 Event Categories

#### User Actions (Informational)
- Quest viewed
- Quest started
- Breadcrumb submitted
- Quest completed
- QR code scanned

#### Errors (Warning/Critical)
- Network failures
- Permission denials
- Authentication failures
- Data validation errors
- API errors

#### Recovery Events (Monitoring)
- Retry attempts
- Fallback activations
- State recovery
- Sync operations

#### Performance (Optimization)
- Page load times
- API response times
- Image load times
- Cache hit/miss rates

---

### 1.2 Event Schema

**Standard Event Structure:**
```typescript
interface AnalyticsEvent {
  // Required fields
  event_name: string;
  timestamp: number; // Unix timestamp in ms
  session_id: string;
  
  // User context
  user_id?: string; // If authenticated
  is_authenticated: boolean;
  
  // Device context
  device: {
    type: 'mobile' | 'tablet' | 'desktop';
    os: string; // 'iOS', 'Android', 'Windows', etc.
    browser: string;
    viewport_width: number;
    viewport_height: number;
    connection_type?: string; // '4g', '3g', 'wifi', etc.
  };
  
  // App context
  app_version: string;
  page_url: string;
  referrer?: string;
  
  // Event-specific properties
  properties: Record<string, any>;
  
  // Error context (if applicable)
  error?: {
    code: string;
    message: string;
    stack?: string;
  };
}
```

---

## 2. Critical Events to Track

### 2.1 QR Code Scanning Events

```typescript
// Successful scan
analytics.track('qr_scan_success', {
  quest_id: string,
  scan_source: 'camera' | 'upload',
  scan_duration_ms: number,
  user_state: 'new' | 'in_progress' | 'completed'
});

// Duplicate scan
analytics.track('qr_scan_duplicate', {
  quest_id: string,
  user_state: 'new' | 'in_progress' | 'completed',
  scan_count: number,
  time_since_last_scan_ms: number
});

// Invalid QR code
analytics.track('qr_scan_invalid', {
  scanned_data_hash: string, // SHA-256 hash for privacy
  error_type: 'malformed' | 'unknown_format' | 'damaged',
  scan_source: 'camera' | 'upload'
});

// Expired quest
analytics.track('qr_scan_expired_quest', {
  quest_id: string,
  expired_date: string,
  days_since_expiration: number
});

// Quest at capacity
analytics.track('quest_at_capacity', {
  quest_id: string,
  capacity: number,
  waitlist_joined: boolean
});
```

---

### 2.2 Breadcrumb Submission Events

```typescript
// Submission initiated
analytics.track('breadcrumb_submission_started', {
  quest_id: string,
  breadcrumb_index: number,
  has_photo: boolean,
  has_text: boolean,
  photo_size_kb?: number
});

// Submission success
analytics.track('breadcrumb_submission_success', {
  quest_id: string,
  breadcrumb_index: number,
  submission_duration_ms: number,
  retry_count: number
});

// Submission failure
analytics.track('breadcrumb_submission_failed', {
  quest_id: string,
  breadcrumb_index: number,
  failure_reason: 'network' | 'timeout' | 'server_error' | 'validation',
  retry_count: number,
  has_local_backup: boolean,
  error_code?: string
});

// Duplicate submission detected
analytics.track('breadcrumb_duplicate_detected', {
  quest_id: string,
  breadcrumb_index: number,
  original_timestamp: number,
  time_diff_ms: number
});

// Out of order attempt
analytics.track('breadcrumb_out_of_order_attempt', {
  quest_id: string,
  attempted_index: number,
  current_index: number
});
```

---

### 2.3 Network Events

```typescript
// App opened offline
analytics.track('app_opened_offline', {
  cached_quests_count: number,
  last_sync_timestamp: number,
  time_since_last_sync_hours: number
});

// Network instability detected
analytics.track('network_instability_detected', {
  connection_drops_count: number,
  queued_actions_count: number,
  sync_success_rate: number, // 0-1
  duration_ms: number
});

// API timeout
analytics.track('api_timeout', {
  endpoint: string,
  timeout_duration_ms: number,
  retry_count: number,
  eventual_outcome: 'success' | 'failed' | 'offline'
});

// Connection restored
analytics.track('connection_restored', {
  offline_duration_ms: number,
  queued_actions_count: number,
  sync_initiated: boolean
});
```

---

### 2.4 Permission Events

```typescript
// Camera permission requested
analytics.track('camera_permission_requested', {
  breadcrumb_index: number,
  is_first_request: boolean
});

// Camera permission denied
analytics.track('camera_permission_denied', {
  breadcrumb_index: number,
  denial_count: number,
  fallback_used: 'gallery' | 'skipped',
  settings_opened: boolean
});

// Location permission denied
analytics.track('location_permission_denied', {
  quest_id: string,
  proximity_verification_skipped: boolean,
  user_choice: 'enable_later' | 'continue_without'
});

// Storage quota exceeded
analytics.track('storage_quota_exceeded', {
  available_mb: number,
  required_mb: number,
  cached_quests_count: number,
  user_action: 'cleared' | 'cancelled'
});
```

---

### 2.5 Authentication Events

```typescript
// Session expired mid-quest
analytics.track('session_expired_mid_quest', {
  quest_id: string,
  breadcrumbs_completed: number,
  refresh_attempted: boolean,
  progress_preserved: boolean
});

// OAuth flow incomplete
analytics.track('oauth_flow_incomplete', {
  provider: string,
  failure_stage: 'popup_closed' | 'network_error' | 'timeout',
  retry_count: number
});

// Suspended account access attempt
analytics.track('suspended_account_access_attempt', {
  user_id: string,
  suspension_reason: string,
  attempted_action: string
});
```

---

### 2.6 Quest Lifecycle Events

```typescript
// Quest deleted mid-progress
analytics.track('quest_deleted_mid_progress', {
  quest_id: string,
  breadcrumbs_completed: number,
  completion_allowed: boolean,
  user_notified: boolean
});

// Quest updated mid-progress
analytics.track('quest_updated_mid_progress', {
  quest_id: string,
  user_version: number,
  latest_version: number,
  changes_summary: string
});

// Duplicate completion attempt
analytics.track('duplicate_completion_attempt', {
  quest_id: string,
  device_1_timestamp: number,
  device_2_timestamp: number,
  time_diff_ms: number
});
```

---

### 2.7 Recovery Events

```typescript
// Recovery initiated
analytics.track('recovery_initiated', {
  failure_type: string,
  recovery_strategy: string,
  context: Record<string, any>
});

// Recovery success
analytics.track('recovery_success', {
  failure_type: string,
  recovery_strategy: string,
  recovery_duration_ms: number,
  retry_count: number
});

// Recovery failed
analytics.track('recovery_failed', {
  failure_type: string,
  recovery_strategy: string,
  final_error: string,
  user_action_required: boolean
});

// Local storage corruption detected
analytics.track('local_storage_corruption_detected', {
  corruption_type: string,
  recovery_attempted: boolean,
  data_loss: 'none' | 'partial' | 'full'
});

// Concurrent update conflict
analytics.track('concurrent_update_conflict', {
  quest_id: string,
  device_1_timestamp: number,
  device_2_timestamp: number,
  resolution_strategy: 'last_write' | 'merge' | 'manual'
});
```

---

### 2.8 Performance Events

```typescript
// Page load performance
analytics.track('page_load_complete', {
  page_type: 'home' | 'quest_detail' | 'breadcrumb',
  load_time_ms: number,
  first_contentful_paint_ms: number,
  time_to_interactive_ms: number,
  cache_hit: boolean
});

// Low performance device detected
analytics.track('low_performance_device_detected', {
  device_memory_gb: number,
  cpu_cores: number,
  performance_mode_enabled: boolean
});

// Large quest loaded
analytics.track('large_quest_loaded', {
  quest_id: string,
  breadcrumb_count: number,
  load_time_ms: number,
  virtualization_enabled: boolean
});
```

---

### 2.9 Browser-Specific Events

```typescript
// Private browsing detected
analytics.track('private_browsing_detected', {
  browser: string,
  user_choice: 'continue' | 'exit'
});

// Navigation interrupted quest
analytics.track('navigation_interrupted_quest', {
  quest_id: string,
  breadcrumb_index: number,
  unsaved_changes: boolean,
  user_choice: 'stayed' | 'left'
});
```

---

## 3. Analytics Implementation

### 3.1 Analytics Service

```typescript
class AnalyticsService {
  private sessionId: string;
  private userId?: string;
  private queue: AnalyticsEvent[] = [];
  
  constructor() {
    this.sessionId = this.generateSessionId();
    this.initializeDeviceContext();
  }
  
  track(eventName: string, properties: Record<string, any> = {}): void {
    const event: AnalyticsEvent = {
      event_name: eventName,
      timestamp: Date.now(),
      session_id: this.sessionId,
      user_id: this.userId,
      is_authenticated: !!this.userId,
      device: this.getDeviceContext(),
      app_version: process.env.NEXT_PUBLIC_APP_VERSION || 'dev',
      page_url: window.location.href,
      referrer: document.referrer,
      properties
    };
    
    // Send immediately if online
    if (navigator.onLine) {
      this.sendEvent(event);
    } else {
      // Queue for later
      this.queue.push(event);
      this.persistQueue();
    }
    
    // Also log to console in dev
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics]', eventName, properties);
    }
  }
  
  trackError(
    eventName: string, 
    error: Error, 
    properties: Record<string, any> = {}
  ): void {
    this.track(eventName, {
      ...properties,
      error: {
        code: error.name,
        message: error.message,
        stack: error.stack
      }
    });
  }
  
  private async sendEvent(event: AnalyticsEvent): Promise<void> {
    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
      });
    } catch (error) {
      // Queue for retry
      this.queue.push(event);
      this.persistQueue();
    }
  }
  
  private getDeviceContext() {
    return {
      type: this.getDeviceType(),
      os: this.getOS(),
      browser: this.getBrowser(),
      viewport_width: window.innerWidth,
      viewport_height: window.innerHeight,
      connection_type: this.getConnectionType()
    };
  }
  
  private getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }
  
  private getConnectionType(): string | undefined {
    const nav = navigator as any;
    return nav.connection?.effectiveType;
  }
  
  async flushQueue(): Promise<void> {
    if (this.queue.length === 0) return;
    
    const events = [...this.queue];
    this.queue = [];
    
    try {
      await fetch('/api/analytics/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ events })
      });
      
      await this.clearPersistedQueue();
    } catch (error) {
      // Restore queue
      this.queue = events;
    }
  }
}

// Global instance
export const analytics = new AnalyticsService();
```

---

### 3.2 Usage Examples

```typescript
// In QR scanner component
const handleQRScan = async (data: string) => {
  try {
    const quest = await parseQRCode(data);
    
    analytics.track('qr_scan_success', {
      quest_id: quest.id,
      scan_source: 'camera',
      scan_duration_ms: scanDuration,
      user_state: getUserQuestState(quest.id)
    });
    
  } catch (error) {
    analytics.track('qr_scan_invalid', {
      scanned_data_hash: hashData(data),
      error_type: 'malformed',
      scan_source: 'camera'
    });
  }
};

// In breadcrumb submission
const submitBreadcrumb = async (data: BreadcrumbData) => {
  const startTime = Date.now();
  
  analytics.track('breadcrumb_submission_started', {
    quest_id: data.questId,
    breadcrumb_index: data.index,
    has_photo: !!data.photo,
    has_text: !!data.text,
    photo_size_kb: data.photo ? data.photo.size / 1024 : undefined
  });
  
  try {
    await api.submitBreadcrumb(data);
    
    analytics.track('breadcrumb_submission_success', {
      quest_id: data.questId,
      breadcrumb_index: data.index,
      submission_duration_ms: Date.now() - startTime,
      retry_count: 0
    });
    
  } catch (error) {
    analytics.trackError('breadcrumb_submission_failed', error, {
      quest_id: data.questId,
      breadcrumb_index: data.index,
      failure_reason: categorizeError(error),
      retry_count: 0,
      has_local_backup: true
    });
  }
};
```

---

## 4. Monitoring Dashboards

### 4.1 Real-Time Health Dashboard

**Metrics to Display:**
- Active users (last 5 minutes)
- Error rate (errors per 100 requests)
- Average API response time
- Offline queue size
- Failed submission rate

**Alerts:**
- Error rate > 5% (warning)
- Error rate > 10% (critical)
- API response time > 3s (warning)
- Failed submission rate > 20% (critical)

---

### 4.2 Edge Case Dashboard

**Metrics:**
```
QR Scanning Issues
├── Invalid QR scans (last 24h)
├── Expired quest scans (last 24h)
├── Quest at capacity (last 24h)
└── Scan success rate

Network Issues
├── Offline app opens (last 24h)
├── API timeouts (last 24h)
├── Network instability events (last 24h)
└── Average offline duration

Permission Issues
├── Camera denials (last 24h)
├── Location denials (last 24h)
├── Storage quota exceeded (last 24h)
└── Permission grant rate

Authentication Issues
├── Session expirations (last 24h)
├── OAuth failures (last 24h)
├── Refresh token failures (last 24h)
└── Auth success rate

Data Integrity
├── Duplicate submissions (last 24h)
├── Concurrent conflicts (last 24h)
├── Corrupted storage (last 24h)
└── Recovery success rate
```

---

### 4.3 User Journey Funnel

```
Quest Discovery
├── QR scans: 1000
├── Valid scans: 950 (95%)
├── Quest views: 920 (92%)
└── Quest starts: 750 (75%)

Quest Completion
├── Quests started: 750
├── First breadcrumb: 700 (93%)
├── 50% complete: 600 (80%)
├── 90% complete: 500 (67%)
└── Completed: 450 (60%)

Drop-off Analysis
├── Network errors: 15%
├── Permission denials: 10%
├── User abandonment: 75%
```

---

## 5. Alerting Rules

### 5.1 Critical Alerts (Immediate Response)

```typescript
const CRITICAL_ALERTS = {
  // API completely down
  api_down: {
    condition: 'error_rate > 50% for 5 minutes',
    notify: ['on-call', 'slack-critical'],
    action: 'Page on-call engineer'
  },
  
  // Mass session expirations (auth service issue)
  mass_session_expiration: {
    condition: 'session_expired events > 100 in 5 minutes',
    notify: ['on-call', 'slack-critical'],
    action: 'Check auth service health'
  },
  
  // Data loss detected
  data_loss: {
    condition: 'local_storage_corruption with data_loss=full > 10 in 1 hour',
    notify: ['on-call', 'slack-critical'],
    action: 'Investigate storage layer'
  }
};
```

---

### 5.2 Warning Alerts (Monitor Closely)

```typescript
const WARNING_ALERTS = {
  // High error rate
  elevated_errors: {
    condition: 'error_rate > 10% for 15 minutes',
    notify: ['slack-warnings'],
    action: 'Review error logs'
  },
  
  // Slow API responses
  slow_api: {
    condition: 'avg_api_response_time > 3s for 10 minutes',
    notify: ['slack-warnings'],
    action: 'Check API performance'
  },
  
  // High permission denial rate
  permission_denials: {
    condition: 'camera_permission_denied > 50% of requests for 1 hour',
    notify: ['slack-warnings'],
    action: 'Review permission flow UX'
  }
};
```

---

### 5.3 Informational Alerts (Daily Digest)

```typescript
const INFO_ALERTS = {
  // Daily summary
  daily_summary: {
    schedule: 'daily at 9am',
    metrics: [
      'total_users',
      'quests_completed',
      'error_rate',
      'top_errors',
      'permission_denial_rate',
      'offline_usage_rate'
    ]
  },
  
  // Weekly trends
  weekly_trends: {
    schedule: 'monday at 9am',
    metrics: [
      'user_growth',
      'completion_rate_trend',
      'error_rate_trend',
      'most_common_edge_cases'
    ]
  }
};
```

---

## 6. Privacy & Compliance

### 6.1 PII Handling

**Never Log:**
- User email addresses
- User names
- Exact GPS coordinates
- Photo content
- User-generated text content

**Safe to Log:**
- Hashed user IDs
- Quest IDs
- Breadcrumb indices
- Error codes
- Performance metrics
- Device characteristics

---

### 6.2 Data Retention

```typescript
const RETENTION_POLICIES = {
  // Raw events
  raw_events: '90 days',
  
  // Aggregated metrics
  daily_aggregates: '2 years',
  monthly_aggregates: '5 years',
  
  // Error logs
  error_logs: '1 year',
  
  // User sessions
  session_data: '30 days'
};
```

---

### 6.3 User Opt-Out

```typescript
class AnalyticsService {
  private analyticsEnabled: boolean = true;
  
  setAnalyticsEnabled(enabled: boolean): void {
    this.analyticsEnabled = enabled;
    localStorage.setItem('analytics_enabled', String(enabled));
  }
  
  track(eventName: string, properties: Record<string, any> = {}): void {
    if (!this.analyticsEnabled) {
      return; // Respect user preference
    }
    
    // ... rest of tracking logic
  }
}
```

---

## 7. Testing Instrumentation

### 7.1 Instrumentation Test Checklist

For each critical event:
- [ ] Event fires at correct time
- [ ] All required properties are included
- [ ] Properties have correct types
- [ ] No PII is logged
- [ ] Event appears in analytics dashboard
- [ ] Event triggers appropriate alerts (if applicable)

---

### 7.2 Mock Analytics for Testing

```typescript
class MockAnalyticsService {
  private events: AnalyticsEvent[] = [];
  
  track(eventName: string, properties: Record<string, any> = {}): void {
    this.events.push({
      event_name: eventName,
      timestamp: Date.now(),
      properties
    } as AnalyticsEvent);
  }
  
  getEvents(eventName?: string): AnalyticsEvent[] {
    if (eventName) {
      return this.events.filter(e => e.event_name === eventName);
    }
    return this.events;
  }
  
  clear(): void {
    this.events = [];
  }
  
  assertEventFired(eventName: string, properties?: Record<string, any>): void {
    const events = this.getEvents(eventName);
    
    if (events.length === 0) {
      throw new Error(`Event ${eventName} was not fired`);
    }
    
    if (properties) {
      const match = events.find(e => 
        Object.entries(properties).every(([key, value]) => 
          e.properties[key] === value
        )
      );
      
      if (!match) {
        throw new Error(`Event ${eventName} was not fired with expected properties`);
      }
    }
  }
}

// Usage in tests
describe('Breadcrumb submission', () => {
  let analytics: MockAnalyticsService;
  
  beforeEach(() => {
    analytics = new MockAnalyticsService();
  });
  
  it('tracks submission failure', async () => {
    // Simulate network error
    mockNetworkFailure();
    
    await submitBreadcrumb(mockData);
    
    analytics.assertEventFired('breadcrumb_submission_failed', {
      failure_reason: 'network',
      has_local_backup: true
    });
  });
});
```

---

## 8. Continuous Improvement

### 8.1 Weekly Review Process

**Every Monday:**
1. Review top 10 errors from previous week
2. Identify patterns in edge cases
3. Prioritize fixes based on frequency and impact
4. Update error messaging if needed
5. Adjust alerting thresholds if needed

---

### 8.2 Monthly Deep Dive

**Every Month:**
1. Analyze user journey funnels
2. Identify drop-off points
3. Review recovery flow success rates
4. A/B test error message improvements
5. Update documentation based on findings

---

### 8.3 Quarterly Goals

**Every Quarter:**
1. Reduce error rate by 20%
2. Improve recovery success rate by 15%
3. Decrease permission denial rate by 10%
4. Increase quest completion rate by 5%

---

## Summary

### Key Instrumentation Principles
1. **Track everything that can fail** - Comprehensive error coverage
2. **Respect user privacy** - Never log PII
3. **Make it actionable** - Every metric should inform decisions
4. **Alert intelligently** - Reduce noise, focus on critical issues
5. **Test thoroughly** - Verify instrumentation works
6. **Review regularly** - Use data to drive improvements

### Priority Events to Implement First
1. ✅ Breadcrumb submission failures
2. ✅ QR scan errors
3. ✅ Network connectivity issues
4. ✅ Permission denials
5. ✅ Session expirations
6. ✅ Recovery flow outcomes
7. ✅ Page load performance
8. ✅ API errors

### Success Metrics
- Error rate < 5%
- Recovery success rate > 90%
- Permission grant rate > 70%
- Quest completion rate > 60%
- Average API response time < 1s
