---
description: Run Playwright browser tests
---

# Browser Testing

This command runs Playwright browser tests for the Merindol Manor application.

## Instructions

### 1. Run Tests

Execute the Playwright test suite:

```bash
npx playwright test
```

This will:
- Run all test files in the `tests/` directory (or configured test directory)
- Execute tests in headless mode by default
- Generate HTML and JSON test reports

### 2. Run Tests in Development Mode

For debugging or visual testing, run tests with the UI:

```bash
npx playwright test --ui
```

Or run tests in headed mode (see browser windows):

```bash
npx playwright test --headed
```

### 3. Run Specific Tests

To run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

To run tests matching a pattern:

```bash
npx playwright test --grep "booking"
```

### 4. Debug Tests

To debug tests with the Playwright Inspector:

```bash
npx playwright test --debug
```

This will:
- Open the Playwright Inspector
- Run tests in debug mode with step-through execution
- Allow you to inspect the browser state at each step

### 5. View Test Reports

After tests complete, view the HTML report:

```bash
npx playwright show-report
```

This opens a local server with detailed test results, screenshots, and traces.

### 6. Update Snapshots

If visual regression tests have changed, update snapshots with:

```bash
npx playwright test --update-snapshots
```

### 7. Test Configuration

Playwright configuration is in `playwright.config.ts`:

- **Browsers**: Chromium, Firefox, WebKit (configured in project)
- **Test directory**: `tests/` (or as configured)
- **Timeout**: Default timeout settings
- **Retries**: Retry configuration for flaky tests

### Common Test Scenarios

#### E2E Testing

Test critical user flows:

- Booking flow navigation and form submission
- Room browsing and filtering
- Authentication (login/logout)
- Contact form submission
- Responsive design across viewport sizes

#### Visual Regression

Test for UI consistency:

- Component screenshots
- Page layout snapshots
- 3D scene rendering (if applicable)
- Responsive breakpoints

#### Accessibility Testing

Test for accessibility compliance:

- ARIA labels and roles
- Keyboard navigation
- Screen reader compatibility
- Color contrast ratios

### Interpreting Results

**Success**:
- All tests pass ✅
- No console errors
- No network failures
- Screenshots match snapshots (if applicable)

**Failure**:
- Review error messages
- Check screenshots in test report
- Use `--debug` flag to step through failing tests
- Review browser console and network logs

### Best Practices

1. **Run tests before commits**: Ensure all tests pass before pushing changes
2. **Use descriptive test names**: Make it clear what each test validates
3. **Test user flows**: Focus on critical paths like booking and contact
4. **Mock external services**: Use Playwright's route mocking for APIs
5. **Clean up test data**: Reset database state between tests if needed
6. **Test responsive design**: Use Playwright's viewport emulation
7. **Page Object Model**: Organize tests using page objects for maintainability

### Troubleshooting

**Tests timeout**:
- Increase timeout in `playwright.config.ts`
- Check for slow network requests or animations
- Use `page.waitForLoadState('networkidle')` if needed

**Flaky tests**:
- Increase retry count in config
- Add explicit waits for dynamic content
- Check for race conditions with animations

**Browser not found**:
- Install browsers: `npx playwright install`
- Update browsers: `npx playwright install --with-deps`

**3D scene issues**:
- Ensure Three.js canvas is ready before interacting
- Wait for 3D models to load
- Test with appropriate hardware acceleration

### Integration with CI/CD

For GitHub Actions or other CI:

```bash
npx playwright install --with-deps
npx playwright test
```

Set `CI=true` environment variable for CI-specific optimizations.

### Notes

- Playwright tests should complement unit tests, not replace them
- Focus on testing user interactions and integrations
- Keep tests fast and reliable
- Use test fixtures to share setup code
- Leverage Playwright's auto-waiting for better reliability
- For 3D scenes, consider performance implications of test rendering
