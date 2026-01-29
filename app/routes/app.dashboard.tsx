import { useState } from "react";

export default function Dashboard() {
  const [step, setStep] = useState(true);
  const [step1, setStep1] = useState(true);
  const [step2, setStep2] = useState(true);
  const [step3, setStep3] = useState(true);
  const [closeGuide, setCloseGuide] = useState(true);
  const [appEnabled, setAppEnabled] = useState(false);
  const [securityEnabled, setSecurityEnabled] = useState(false);
  const completedSteps = [appEnabled, securityEnabled].filter(Boolean).length;
  const totalSteps = 2;

  return (
    <s-page>
      <s-banner heading="App Disabled" tone="warning" dismissible>
        Please enable the app by clicking the button below, and then click save
        in your Theme Editor to activate the Mobile Menu Bar on your store{" "}
        <s-button>Enable App</s-button>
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
            <s-grid gap="small-200">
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
                      checked={appEnabled}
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
                              <s-button variant="primary">
                                Enable App Embed
                              </s-button>
                              <s-button variant="tertiary" tone="neutral">
                                {" "}
                                Refresh status{" "}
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
                      label="Enable Security Protection Settings"
                      checked={securityEnabled}
                      onChange={(e) =>
                        setSecurityEnabled(e.currentTarget.checked)
                      }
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
                              Enable settings like disable right click, disable
                              coping text and much more.
                            </s-paragraph>
                            <s-stack direction="inline" gap="small-200">
                              <s-button variant="primary">Review</s-button>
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
                <s-text>Total Blocks</s-text>
                <s-text>10</s-text>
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
                <s-text>Total Countries Block</s-text>
                <s-text>10</s-text>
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
                <s-text>Total IPs Block</s-text>
                <s-text>10</s-text>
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
              <s-stack gap="small" alignItems="center">
                <s-stack direction="inline">
                  <s-icon type="globe" />
                  <s-text>Country Block</s-text>
                </s-stack>
                <s-text>10</s-text>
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
                <s-stack direction="inline">
                  <s-icon type="layout-logo-block" />
                  <s-text>IP Block</s-text>
                </s-stack>
                <s-text>10</s-text>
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
                <s-stack direction="inline">
                  <s-icon
                    type="package-returned
"
                  />
                  <s-text>Customize Layout</s-text>
                </s-stack>
                <s-text>10</s-text>
                <s-badge>Fulfilled</s-badge>
              </s-stack>
            </s-grid>
          </s-box>
        </s-grid>
      </s-section>
    </s-page>
  );
}
