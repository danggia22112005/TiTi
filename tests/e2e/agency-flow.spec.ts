import { expect, test } from "@playwright/test";

const ADMIN_EMAIL = process.env.ADMIN_SEED_EMAIL || "admin@titistudio.com";
const ADMIN_PASSWORD = process.env.ADMIN_SEED_PASSWORD || "AdminPassword123!";

test.describe("TiTi Studio End-to-End Flows", () => {
  test("TC-E2E-01: Landing Page -> Case Study -> Contact Form -> Verify Lead in /admin", async ({
    page,
  }) => {
    const uniqueSuffix = Date.now();
    const testLeadName = `E2E Lead ${uniqueSuffix}`;
    const testLeadEmail = `e2e.lead.${uniqueSuffix}@example.com`;

    // 1. Visit Landing Page
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1 })
    ).toContainText("Biến Lượt Xem Thành");

    // Verify core sections rendered from DB
    await expect(page.locator("#services")).toBeVisible();
    await expect(page.locator("#case-studies")).toBeVisible();
    await expect(page.locator("#testimonials")).toBeVisible();
    await expect(page.locator("#faq")).toBeVisible();
    await expect(page.locator("#book-call")).toBeVisible();

    // 2. Open first Case Study from Landing Page
    await page
      .locator("#case-studies a")
      .filter({ hasText: "AlphaTrade" })
      .first()
      .click();

    await expect(page).toHaveURL(/\/case-studies\/alphatrade-academy-organic-growth/);
    await expect(page.getByText("01 / THE CHALLENGE")).toBeVisible();
    await expect(page.getByText("02 / THE SOLUTION")).toBeVisible();
    await expect(page.getByText("03 / THE RESULTS")).toBeVisible();

    // 3. Navigate to Contact / Booking Page
    await page.goto("/contact");

    // Verify validation errors on invalid submission
    await page.getByLabel(/Họ và tên/i).fill("A");
    await page.getByLabel(/Email công việc/i).fill("invalid-email");
    await page.getByLabel(/Mục tiêu tăng trưởng/i).fill("short");
    await page.getByRole("button", { name: /Xác nhận đặt lịch/i }).click();
    await expect(page.getByRole("alert")).toBeVisible();

    // Switch to General Contact tab and submit valid form
    await page.getByRole("button", { name: /Liên hệ chung/i }).click();
    await page.getByLabel(/Họ và tên/i).fill(testLeadName);
    await page.getByLabel(/Email công việc/i).fill(testLeadEmail);
    await page.getByLabel(/Công ty \/ Thương hiệu/i).fill("E2E Trading Brand");
    await page
      .getByLabel(/Mục tiêu tăng trưởng/i)
      .fill(
        "Chúng tôi muốn triển khai hệ thống video YouTube và VSL funnel trong quý tới."
      );
    await page.getByRole("button", { name: /Gửi tin nhắn liên hệ/i }).click();

    await expect(
      page.getByText(/Đã gửi tin nhắn liên hệ thành công/i)
    ).toBeVisible();
    await expect(page.getByText(/Mã yêu cầu:/i)).toBeVisible();

    // 4. Verify unauthenticated /admin redirects to /admin/login
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);

    // 5. Login as Admin
    await page.getByLabel(/Email quản trị/i).fill(ADMIN_EMAIL);
    await page.getByLabel(/Mật khẩu/i).fill(ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Đăng nhập Admin CMS/i }).click();

    await expect(page).toHaveURL(/\/admin$/);
    await expect(
      page.getByRole("heading", { name: /Dashboard Tổng Quan/i })
    ).toBeVisible();

    // 6. Verify newly submitted Lead appears in /admin/bookings
    await page.goto("/admin/bookings");
    const leadRow = page.locator("tr", { hasText: testLeadEmail });
    await expect(leadRow).toBeVisible();
    await expect(leadRow).toContainText(testLeadName);

    // Open Lead detail drawer, update status to CONTACTED, and save
    await leadRow.getByRole("button", { name: "Chi tiết" }).click();
    await page.locator("select").last().selectOption("CONTACTED");
    await page
      .getByPlaceholder(/Ghi nhận lịch gọi Google Meet/i)
      .fill("E2E verified lead note");
    await page.getByRole("button", { name: "Lưu thay đổi" }).click();
    await page.getByRole("button", { name: "Đóng" }).click();
    await expect(leadRow).toContainText("CONTACTED");

    // Cleanup: delete test lead so database stays clean
    page.once("dialog", (dialog) => dialog.accept());
    await leadRow.getByRole("button", { name: new RegExp(`Xóa lead ${testLeadName}`) }).click();
    await expect(leadRow).toHaveCount(0);
  });

  test("TC-E2E-02: Admin creates and deletes a Case Study reflected on Public site", async ({
    page,
  }) => {
    const suffix = Date.now();
    const csTitle = `E2E Growth Study ${suffix}`;
    const csSlug = `e2e-growth-study-${suffix}`;

    // Login first
    await page.goto("/admin/login");
    await page.getByLabel(/Email quản trị/i).fill(ADMIN_EMAIL);
    await page.getByLabel(/Mật khẩu/i).fill(ADMIN_PASSWORD);
    await page.getByRole("button", { name: /Đăng nhập Admin CMS/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    // Create Case Study
    await page.goto("/admin/case-studies");
    await page.getByRole("button", { name: /Thêm Case Study/i }).click();

    const modal = page.locator("form");
    await modal.locator("input").nth(0).fill(csTitle);
    await modal.locator("input").nth(1).fill(csSlug);
    await modal.locator("input").nth(2).fill("E2E FinTech Client");
    await modal.locator("input").nth(3).fill("FinTech");
    await modal
      .locator("textarea")
      .nth(0)
      .fill("E2E summary describing organic video funnel scaling.");
    await modal
      .locator("textarea")
      .nth(1)
      .fill("Challenge faced by the client before partnering with us.");
    await modal
      .locator("textarea")
      .nth(2)
      .fill("Our bespoke content and funnel architecture solution.");
    await modal
      .locator("textarea")
      .nth(3)
      .fill("Achieved 2x qualified calls within 60 days.");

    await modal.getByRole("button", { name: "Tạo Case Study" }).click();

    const row = page.locator("tr", { hasText: csTitle });
    await expect(row).toBeVisible();

    // Verify live on public route
    await page.goto(`/case-studies/${csSlug}`);
    await expect(page.getByRole("heading", { name: csTitle })).toBeVisible();

    // Cleanup: delete Case Study from Admin
    await page.goto("/admin/case-studies");
    const rowAfterNav = page.locator("tr", { hasText: csTitle });
    await expect(rowAfterNav).toBeVisible();
    page.once("dialog", (dialog) => dialog.accept());
    await rowAfterNav
      .getByRole("button", { name: new RegExp(`Xóa ${csTitle}`) })
      .click();
    await expect(rowAfterNav).toHaveCount(0);
  });

  test("TC-E2E-03: Mobile viewport responsiveness & navigation drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    // Verify no horizontal overflow on mobile
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);

    // Open mobile menu drawer and verify navigation link appears
    await page.getByRole("button", { name: "Toggle navigation menu" }).click();
    await expect(
      page.getByRole("link", { name: "Book a Discovery Call" })
    ).toBeVisible();
  });
});
