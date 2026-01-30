import { useState } from "react";

export default function Dashboard() {
  const [step, setStep] = useState(true);
  const [step1, setStep1] = useState(true);
  const [step2, setStep2] = useState(true);
  const [closeGuide, setCloseGuide] = useState(true);
  const [appEnabled, setAppEnabled] = useState(false);
  const [securityEnabled, setSecurityEnabled] = useState(false);
  const completedSteps = [appEnabled, securityEnabled].filter(Boolean).length;
  const totalSteps = 2;

  // handle review enabled

  const handleReviewEnabled = async () => {
    setSecurityEnabled(true);
    setStep2(false);
    try {
      const result = await shopify.reviews.request();
      if (!result.success) {
        console.log(
          `Review modal not displayed. Reason: ${result.code}: ${result.message}`,
        );
      }
      // if result.success *is* true, then review modal is displayed
    } catch (error) {
      console.error("Error requesting review:", error);
    }
  };

  return (
    <s-page>
      <s-banner heading="App Disabled" tone="warning" dismissible>
        <s-stack direction="block" gap="small-400">
          <s-paragraph>
            Please enable the app by clicking the button below, and then click
            save in your store{" "}
          </s-paragraph>
          <s-button
            onClick={() => {
              window.open(
                "https://admin.shopify.com/store/shopishore-developer-store/themes/149173010484/editor?context=apps",
              );
            }}
          >
            Enable App
          </s-button>
        </s-stack>
      </s-banner>
      <s-banner
        heading=" Welcome to Mobile Menu Bar
"
        tone="info"
        dismissible
      >
        Add a fast, sticky bottom navigation to improve your mobile store
        experience. Your customers will enjoy easier navigation and faster
        access to key pages.
      </s-banner>
      {closeGuide && (
        <s-section>
          <s-grid gap="base">
            <s-grid gap="small">
              <s-grid
                gridTemplateColumns="1fr auto auto"
                gap="small-300"
                alignItems="center"
              >
                <s-heading>Setup Guide</s-heading>
                <s-button
                  accessibilityLabel="Dismiss Guide"
                  variant="tertiary"
                  tone="neutral"
                  icon={closeGuide ? "x" : ""}
                  onClick={() => setCloseGuide(false)}
                />
                <s-button
                  accessibilityLabel="Toggle setup guide"
                  variant="tertiary"
                  tone="neutral"
                  icon={step ? "chevron-up" : "chevron-down"}
                  onClick={() => setStep(!step)}
                />
              </s-grid>

              <s-paragraph color="subdued">
                {completedSteps} out of {totalSteps} steps completed
              </s-paragraph>
            </s-grid>
            {step && (
              <s-box borderRadius="base" border="base" background="base">
                <s-box>
                  <s-grid
                    gridTemplateColumns="1fr auto"
                    gap="base"
                    padding="small"
                  >
                    <s-checkbox
                      label="Enable Our App"
                      onChange={(e) => setAppEnabled(e.currentTarget.checked)}
                    />
                    <s-button
                      accessibilityLabel="Toggle step 1 details"
                      variant="tertiary"
                      icon={step1 ? "chevron-up" : "chevron-down"}
                      onClick={() => setStep1(!step1)}
                    />
                  </s-grid>
                  {step1 && (
                    <s-box padding="small" paddingBlockStart="none">
                      <s-box
                        padding="base"
                        background="subdued"
                        borderRadius="base"
                      >
                        <s-grid
                          gridTemplateColumns="1fr auto"
                          gap="base"
                          alignItems="center"
                        >
                          <s-grid gap="small-200">
                            <s-paragraph>
                              Activate the app embed in your theme to activate
                              the mobile menu bar on your storefront.
                            </s-paragraph>
                            <s-stack direction="inline" gap="small-200">
                              <s-button
                                variant="primary"
                                onClick={() => {
                                  window.open(
                                    "https://admin.shopify.com/store/shopishore-developer-store/themes/149173010484/editor?context=apps",
                                  );
                                }}
                              >
                                Enable App
                              </s-button>

                              <s-button variant="tertiary" tone="neutral">
                                Refresh status
                              </s-button>
                            </s-stack>
                          </s-grid>
                          <s-box maxBlockSize="80px" maxInlineSize="80px">
                            <s-image
                              src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                              alt="Customize checkout illustration"
                            />
                          </s-box>
                        </s-grid>
                      </s-box>
                    </s-box>
                  )}
                </s-box>
                <s-divider />
                <s-box>
                  <s-grid
                    gridTemplateColumns="1fr auto"
                    gap="base"
                    padding="small"
                  >
                    <s-checkbox
                      label="Secure your app"
                      checked={securityEnabled}
                      disabled={!securityEnabled}
                    />

                    <s-button
                      accessibilityLabel="Toggle step 1 details"
                      variant="tertiary"
                      icon={step2 ? "chevron-up" : "chevron-down"}
                      onClick={() => setStep2(!step2)}
                    />
                  </s-grid>
                  {step2 && (
                    <s-box padding="small" paddingBlockStart="none">
                      <s-box
                        padding="base"
                        background="subdued"
                        borderRadius="base"
                      >
                        <s-grid
                          gridTemplateColumns="1fr auto"
                          gap="base"
                          alignItems="center"
                        >
                          <s-grid gap="small-200">
                            <s-paragraph>
                              Review and enable essential security settings to
                              keep your data safe.
                            </s-paragraph>
                            <s-stack direction="inline" gap="small-200">
                              <s-button
                                variant="primary"
                                onClick={handleReviewEnabled}
                              >
                                Review
                              </s-button>
                            </s-stack>
                          </s-grid>
                          <s-box maxBlockSize="80px" maxInlineSize="80px">
                            <s-image
                              src="https://cdn.shopify.com/s/assets/admin/checkout/settings-customizecart-705f57c725ac05be5a34ec20c05b94298cb8afd10aac7bd9c7ad02030f48cfa0.svg"
                              alt="Customize checkout illustration"
                            />
                          </s-box>
                        </s-grid>
                      </s-box>
                    </s-box>
                  )}
                </s-box>
              </s-box>
            )}
          </s-grid>
        </s-section>
      )}
      <s-section heading="Quick Stats">
        <s-grid
          gridTemplateColumns="repeat(auto-fit, minmax(155px, 1fr))"
          gap="base"
        >
          {/* Featured template 1 */}
          <s-box border="base" borderRadius="base" overflow="hidden">
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-stack gap="small" alignItems="center">
                <s-heading>Total Blocks</s-heading>
                <s-text>0</s-text>
                <s-badge>Fulfilled</s-badge>
              </s-stack>
            </s-grid>
          </s-box>
          {/* Featured template 2 */}
          <s-box
            border="base"
            borderRadius="base"
            background="transparent"
            overflow="hidden"
          >
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-stack gap="small" alignItems="center">
                <s-heading>Total Countries Block</s-heading>
                <s-text>0</s-text>
                <s-badge>Fulfilled</s-badge>
              </s-stack>
            </s-grid>
          </s-box>
          {/* Featured template 3 */}
          <s-box
            border="base"
            borderRadius="base"
            background="transparent"
            overflow="hidden"
          >
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-stack gap="small" alignItems="center">
                <s-heading>Total IPs Block</s-heading>
                <s-text>0</s-text>
                <s-badge>Fulfilled</s-badge>
              </s-stack>
            </s-grid>
          </s-box>
        </s-grid>
      </s-section>
      <s-section heading="Quick Actions">
        <s-grid
          gridTemplateColumns="repeat(auto-fit, minmax(155px, 1fr))"
          gap="base"
        >
          {/* Featured template 1 */}
          <s-box border="base" borderRadius="base" overflow="hidden">
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-stack gap="small">
                <s-stack direction="inline">
                  <s-icon type="globe" />
                  <s-heading>Country Block</s-heading>
                </s-stack>
                <s-text>
                  Block traffic from specific countries to prevent unwanted
                  access.
                </s-text>
                <s-paragraph>No countries blocked</s-paragraph>
                <s-button href="/app/country_ip_blocker">
                  Manage Countries
                </s-button>
              </s-stack>
            </s-grid>
          </s-box>
          {/* Featured template 2 */}
          <s-box
            border="base"
            borderRadius="base"
            background="transparent"
            overflow="hidden"
          >
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-stack gap="small">
                <s-stack direction="inline">
                  <s-icon type="layout-logo-block" />
                  <s-heading>IP Block</s-heading>
                </s-stack>
                <s-text>
                  Restrict access by blocking specific IP addresses.
                </s-text>
                <s-paragraph>No IPs blocked</s-paragraph>
                <s-button href="/app/country_ip_blocker">Manage IPs</s-button>
              </s-stack>
            </s-grid>
          </s-box>
          {/* Featured template 3 */}
          <s-box
            border="base"
            borderRadius="base"
            background="transparent"
            overflow="hidden"
          >
            <s-divider />
            <s-grid
              gridTemplateColumns="1fr auto"
              background="base"
              padding="small"
              gap="small"
              alignItems="center"
            >
              <s-stack gap="small">
                <s-stack direction="inline">
                  <s-icon type="package-returned" />
                  <s-heading>Customize Layout</s-heading>
                </s-stack>
                <s-text>
                  Design and personalize the popup layout shown to blocked
                  users.
                </s-text>
                <s-button href="/app/popup_customization">
                  Manage Layout
                </s-button>
              </s-stack>
            </s-grid>
          </s-box>
        </s-grid>
      </s-section>
    </s-page>
  );
}
