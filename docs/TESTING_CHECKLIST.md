# Frontend Testing Checklist
## Ekram Tofik - Frontend Developer

**Feature Branch:** `feature/frontend-workspace-implementation`  
**Test Date:** _____________  
**Tester:** _____________

---

## 🧪 Test Scenarios

### 1. LOGIN PAGE TESTS

#### Test Case 1.1: Empty Form Validation
- [ ] Navigate to `/login`
- [ ] Click "Sign In" without entering anything
- [ ] **Expected:** "Email is required" error message appears
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-login-empty-validation.png`

#### Test Case 1.2: Invalid Email Format
- [ ] Enter invalid email: `test@invalid`
- [ ] Enter password: `password123`
- [ ] Click "Sign In"
- [ ] **Expected:** "Please enter a valid email address" error
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-login-invalid-email.png`

#### Test Case 1.3: Empty Password
- [ ] Enter valid email: `test@example.com`
- [ ] Leave password empty
- [ ] Click "Sign In"
- [ ] **Expected:** "Password is required" error
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 1.4: Invalid Credentials
- [ ] Enter email: `wrong@example.com`
- [ ] Enter password: `wrongpassword`
- [ ] Click "Sign In"
- [ ] **Expected:** Backend error message displayed in red alert box
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-login-invalid-credentials.png`

#### Test Case 1.5: Successful Login
- [ ] Enter valid credentials (create test user if needed)
- [ ] Click "Sign In"
- [ ] **Expected:** 
  - Loading spinner appears on button
  - Success toast: "Welcome back!"
  - Redirect to `/workspaces`
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-login-success.png`

#### Test Case 1.6: Password Visibility Toggle
- [ ] Enter password
- [ ] Click eye icon
- [ ] **Expected:** Password becomes visible
- [ ] Click eye-off icon
- [ ] **Expected:** Password becomes hidden
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 1.7: Remember Me Checkbox
- [ ] Check "Remember me" checkbox
- [ ] **Expected:** Checkbox is checked
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 2. WORKSPACE LISTING TESTS

#### Test Case 2.1: Loading State
- [ ] Login and navigate to `/workspaces`
- [ ] Observe initial load
- [ ] **Expected:** Skeleton loaders appear while fetching
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-workspace-loading.png`

#### Test Case 2.2: Empty Workspace List
- [ ] Login with new user (no workspaces)
- [ ] **Expected:**
  - "No workspaces yet" heading
  - "Create your first workspace to get started" message
  - Create button is visible
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-workspace-empty.png`

#### Test Case 2.3: Display Workspaces
- [ ] Login with user that has workspaces
- [ ] **Expected:** Each workspace card shows:
  - Avatar/icon
  - Workspace name
  - Member count with icon
  - Last active time (if available)
  - User role badge (Admin/Member)
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-workspace-list.png`

#### Test Case 2.4: Workspace Card Hover
- [ ] Hover over workspace card
- [ ] **Expected:**
  - Border changes to primary color
  - Shadow appears
  - Name changes to primary color
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 2.5: Network Error Handling
- [ ] Open DevTools Network tab
- [ ] Set network to "Offline"
- [ ] Refresh `/workspaces` page
- [ ] **Expected:**
  - Red error alert box appears
  - "Failed to load workspaces" message
  - Retry option available
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-workspace-error.png`

#### Test Case 2.6: Multiple Workspaces Layout
- [ ] Login with user that has 4+ workspaces
- [ ] **Expected:** 
  - Desktop: 2 columns grid
  - Mobile: 1 column grid
  - Proper spacing between cards
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 3. WORKSPACE CREATION TESTS

#### Test Case 3.1: Open Creation Modal
- [ ] Click "Create new workspace" button
- [ ] **Expected:**
  - Modal appears with animation
  - "Create new workspace" title
  - Name input field (focused)
  - Description textarea
  - Cancel and Create buttons
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-create-modal-open.png`

#### Test Case 3.2: Close Modal with Cancel
- [ ] Open creation modal
- [ ] Click "Cancel" button
- [ ] **Expected:** Modal closes smoothly
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.3: Close Modal with ESC
- [ ] Open creation modal
- [ ] Press ESC key
- [ ] **Expected:** Modal closes
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.4: Close Modal with Overlay Click
- [ ] Open creation modal
- [ ] Click on dark overlay (outside modal)
- [ ] **Expected:** Modal closes
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.5: Empty Name Validation
- [ ] Open creation modal
- [ ] Leave name empty
- [ ] Click "Create workspace"
- [ ] **Expected:** "Workspace name is required" error
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-create-empty-validation.png`

#### Test Case 3.6: Short Name Validation
- [ ] Enter name: `A` (1 character)
- [ ] Click "Create workspace"
- [ ] **Expected:** "Workspace name must be at least 2 characters" error
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.7: Long Name Validation
- [ ] Enter name with 101 characters
- [ ] Click "Create workspace"
- [ ] **Expected:** "Workspace name must be less than 100 characters" error
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.8: Successful Creation (Name Only)
- [ ] Enter valid name: `Test Workspace`
- [ ] Leave description empty
- [ ] Click "Create workspace"
- [ ] **Expected:**
  - Button shows loading spinner
  - Success toast: "Workspace created successfully!"
  - Modal closes
  - New workspace appears in list
  - Auto-navigate to new workspace
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-create-success.png`

#### Test Case 3.9: Successful Creation (Name + Description)
- [ ] Enter name: `Marketing Team`
- [ ] Enter description: `Our marketing team workspace`
- [ ] Click "Create workspace"
- [ ] **Expected:** Same as 3.8
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.10: Backend Validation Error
- [ ] Try creating workspace with duplicate name (if backend prevents)
- [ ] **Expected:** Backend error displayed in modal
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-create-backend-error.png`

#### Test Case 3.11: Network Error During Creation
- [ ] Open modal
- [ ] Enter valid name
- [ ] Set network to "Offline" in DevTools
- [ ] Click "Create workspace"
- [ ] **Expected:** Network error message displayed
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 3.12: Modal Disabled During Creation
- [ ] Start creating workspace
- [ ] While loading, try to:
  - Close modal → Should not close
  - Edit fields → Should be disabled
  - Click Cancel → Should be disabled
- [ ] **Expected:** All interactions disabled during API call
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 4. WORKSPACE SWITCHING TESTS

#### Test Case 4.1: Click to Switch Workspace
- [ ] Have at least 2 workspaces
- [ ] Click on a workspace card
- [ ] **Expected:**
  - Card shows loading/disabled state
  - Success toast: "Switched workspace successfully!"
  - Navigate to `/w/{workspace_id}/home`
  - localStorage updated with workspace ID
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-switch-success.png`

#### Test Case 4.2: Verify Workspace ID in Storage
- [ ] Switch workspace
- [ ] Open DevTools → Application → Local Storage
- [ ] **Expected:** `current_workspace_id` key contains correct UUID
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-switch-localstorage.png`

#### Test Case 4.3: Verify Workspace Header in Requests
- [ ] Switch workspace
- [ ] Open DevTools → Network tab
- [ ] Make any API request
- [ ] Check request headers
- [ ] **Expected:** `X-Workspace-ID` header present with correct UUID
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-switch-headers.png`

#### Test Case 4.4: Backend Switch Endpoint Called
- [ ] Clear network tab
- [ ] Switch workspace
- [ ] Check network tab
- [ ] **Expected:** POST request to `/api/workspaces/switch/`
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 4.5: Switch Error Handling
- [ ] Set network to "Offline"
- [ ] Try switching workspace
- [ ] **Expected:** Error toast displayed
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 4.6: Zustand Store Updated
- [ ] Install React DevTools
- [ ] Switch workspace
- [ ] Check Zustand store state
- [ ] **Expected:** `currentWorkspaceId` updated correctly
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 5. INTEGRATION TESTS

#### Test Case 5.1: Full User Flow
- [ ] Start from login page
- [ ] Login successfully
- [ ] View workspace list
- [ ] Create new workspace
- [ ] Verify new workspace appears
- [ ] Switch between workspaces
- [ ] **Expected:** All steps work seamlessly
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 5.2: Create Multiple Workspaces
- [ ] Create 3 workspaces in a row
- [ ] **Expected:** All appear in list correctly
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 5.3: Logout and Re-login
- [ ] Switch to a workspace
- [ ] Logout
- [ ] Login again
- [ ] **Expected:** Returns to workspace picker, not auto-switched
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 5.4: Direct URL Access
- [ ] Copy workspace URL: `/w/{workspace_id}/home`
- [ ] Logout
- [ ] Paste URL in browser
- [ ] **Expected:** Redirect to login, then to workspaces
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 6. RESPONSIVE DESIGN TESTS

#### Test Case 6.1: Mobile View (375px)
- [ ] Set viewport to 375px width
- [ ] Test all functionality
- [ ] **Expected:**
  - Single column layout
  - Modal fits screen
  - Buttons are touch-friendly
- [ ] **Result:** ☐ Pass ☐ Fail
- [ ] **Screenshot:** `test-mobile-view.png`

#### Test Case 6.2: Tablet View (768px)
- [ ] Set viewport to 768px width
- [ ] Test all functionality
- [ ] **Expected:** Proper layout adaptation
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 6.3: Desktop View (1920px)
- [ ] Set viewport to 1920px width
- [ ] **Expected:** Content centered, max-width applied
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 7. ACCESSIBILITY TESTS

#### Test Case 7.1: Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] **Expected:** Logical focus order, visible focus indicators
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 7.2: ESC Key Closes Modal
- [ ] Already tested in 3.3
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 7.3: Enter Key Submits Forms
- [ ] Focus on input field
- [ ] Press Enter
- [ ] **Expected:** Form submits
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 7.4: Screen Reader Labels
- [ ] Inspect with Accessibility DevTools
- [ ] **Expected:** All buttons and inputs have proper labels
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 8. PERFORMANCE TESTS

#### Test Case 8.1: Large Workspace List
- [ ] Create/have 20+ workspaces
- [ ] Load workspace picker
- [ ] **Expected:** Loads within 2 seconds
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 8.2: Network Throttling
- [ ] Set DevTools to "Slow 3G"
- [ ] Test all functionality
- [ ] **Expected:** Proper loading states, no crashes
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 8.3: Concurrent Operations
- [ ] Try switching workspace during creation
- [ ] **Expected:** Operations queued properly, no race conditions
- [ ] **Result:** ☐ Pass ☐ Fail

---

### 9. BROWSER COMPATIBILITY TESTS

#### Test Case 9.1: Chrome/Edge
- [ ] Test all functionality in Chrome
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 9.2: Firefox
- [ ] Test all functionality in Firefox
- [ ] **Result:** ☐ Pass ☐ Fail

#### Test Case 9.3: Safari
- [ ] Test all functionality in Safari
- [ ] **Result:** ☐ Pass ☐ Fail

---

## 📊 Test Summary

| Category | Total Tests | Passed | Failed | Blocked |
|----------|-------------|--------|--------|---------|
| Login | 7 | ___ | ___ | ___ |
| Workspace Listing | 6 | ___ | ___ | ___ |
| Workspace Creation | 12 | ___ | ___ | ___ |
| Workspace Switching | 6 | ___ | ___ | ___ |
| Integration | 4 | ___ | ___ | ___ |
| Responsive | 3 | ___ | ___ | ___ |
| Accessibility | 4 | ___ | ___ | ___ |
| Performance | 3 | ___ | ___ | ___ |
| Browser Compat | 3 | ___ | ___ | ___ |
| **TOTAL** | **48** | ___ | ___ | ___ |

---

## 🐛 Bugs Found

### Bug #1
- **Severity:** ☐ Critical ☐ High ☐ Medium ☐ Low
- **Description:** 
- **Steps to Reproduce:**
- **Expected:**
- **Actual:**
- **Screenshot:**

### Bug #2
- **Severity:** ☐ Critical ☐ High ☐ Medium ☐ Low
- **Description:** 
- **Steps to Reproduce:**
- **Expected:**
- **Actual:**
- **Screenshot:**

---

## ✅ Test Sign-off

- [ ] All critical tests passed
- [ ] All high-priority tests passed
- [ ] Known issues documented
- [ ] Screenshots captured
- [ ] Test report submitted

**Tester Signature:** _____________  
**Date:** _____________  
**Status:** ☐ Ready for Production ☐ Needs Fixes ☐ Blocked

---

## 📝 Notes

_Add any additional observations, recommendations, or concerns here._

---

**Last Updated:** December 2024
