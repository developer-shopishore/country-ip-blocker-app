import { useState, useEffect } from "react";

const defaultAllowedControls = {
  fontFamily: false,
  fontSize: true,
  fontWeight: true,
  textTransform: true,
  fontStyle: true,
  lineHeight: true,
  letterSpacing: true,
  wordSpacing: true,
  textAlign: true,
  textDecoration: true,
  textColor: true,
  textHoverColor: true,
  textTransition: true,
};
type AllowedControlsType = typeof defaultAllowedControls;

const defaultTypographySettings: TypographySettings = {
  fontFamily: "Arial, sans-serif",
  fontSize: { value: "16", unit: "px" },
  fontWeight: "400",
  textTransform: "none",
  fontStyle: "normal",
  lineHeight: { value: "1.2", unit: "em" },
  letterSpacing: { value: "0", unit: "px" },
  wordSpacing: { value: "0", unit: "px" },
  textAlign: "left",
  textDecoration: "none",
  textColor: "#000000",
  textHoverColor: "#666666",
  textTransition: { duration: "300", type: "ease-in-out" },
};

// Types
export interface TypographySettings {
  fontFamily?: string;
  fontSize?: {
    value: string;
    unit: "px" | "em" | "rem" | "%" | "vw" | "vh";
  };
  fontWeight?: string;
  textTransform?: "uppercase" | "lowercase" | "capitalize" | "none";
  fontStyle?: "normal" | "italic" | "oblique";
  lineHeight?: {
    value: string;
    unit: "px" | "em" | "rem" | "%" | "vw" | "vh";
  };
  letterSpacing?: {
    value: string;
    unit: "px" | "em" | "rem";
  };
  wordSpacing?: {
    value: string;
    unit: "px" | "em" | "rem";
  };
  textAlign?: "left" | "right" | "center" | "justify";
  textDecoration?:
    | "none"
    | "underline"
    | "line-through"
    | "overline"
    | "underline overline";
  textColor?: string;
  textHoverColor?: string;
  textTransition?: { duration: string; type: string };
}

const defaultControlBoxConfig = {
  controlBoxTitle: "Typography Settings",
  expand: false,
};
type ControlBoxConfigType = typeof defaultControlBoxConfig;

interface TypographyComponentProps {
  onChange?: (settings: TypographySettings) => void;
  allowedControls?: Partial<AllowedControlsType>;
  controlBoxConfig?: ControlBoxConfigType;
  defaultTypographyConfiguration?: Partial<TypographySettings>;
}

export function TypographyComponent({
  onChange,
  allowedControls = {},
  controlBoxConfig = defaultControlBoxConfig,
  defaultTypographyConfiguration = defaultTypographySettings,
}: TypographyComponentProps) {
  const [isExpand, setIsExpand] = useState<boolean>(controlBoxConfig.expand);

  const [settings, setSettings] = useState<TypographySettings>({
    ...defaultTypographySettings,
    ...defaultTypographyConfiguration,
    fontSize: {
      ...defaultTypographySettings.fontSize,
      ...defaultTypographyConfiguration.fontSize,
    },
    lineHeight: {
      ...defaultTypographySettings.lineHeight,
      ...defaultTypographyConfiguration.lineHeight,
    },
    letterSpacing: {
      ...defaultTypographySettings.letterSpacing,
      ...defaultTypographyConfiguration.letterSpacing,
    },
    wordSpacing: {
      ...defaultTypographySettings.wordSpacing,
      ...defaultTypographyConfiguration.wordSpacing,
    },
    textColor: defaultTypographySettings.textColor,
    textHoverColor: defaultTypographySettings.textHoverColor,
    textTransition: {
      ...defaultTypographySettings.textTransition,
      ...defaultTypographyConfiguration.textTransition,
    },
  });
  console.log("settings", settings);

  const controls: AllowedControlsType = {
    ...defaultAllowedControls,
    ...allowedControls,
  };

  // Options Data
  const fontFamilyOptions = [
    { label: "Arial", value: "Arial, sans-serif" },
    { label: "Helvetica", value: "Helvetica, sans-serif" },
    { label: "Times New Roman", value: '"Times New Roman", serif' },
    { label: "Georgia", value: "Georgia, serif" },
    { label: "Courier New", value: '"Courier New", monospace' },
    { label: "Verdana", value: "Verdana, sans-serif" },
    { label: "Roboto", value: "Roboto, sans-serif" },
    { label: "Open Sans", value: '"Open Sans", sans-serif' },
    { label: "Lato", value: "Lato, sans-serif" },
    { label: "Montserrat", value: "Montserrat, sans-serif" },
  ];

  const unitOptions = [
    { label: "px", value: "px" },
    { label: "em", value: "em" },
    { label: "rem", value: "rem" },
    { label: "%", value: "%" },
    { label: "vw", value: "vw" },
    { label: "vh", value: "vh" },
  ];

  const fontWeightOptions = [
    { label: "100 - Thin", value: "100" },
    { label: "200 - Extra Light", value: "200" },
    { label: "300 - Light", value: "300" },
    { label: "400 - Normal", value: "400" },
    { label: "500 - Medium", value: "500" },
    { label: "600 - Semi Bold", value: "600" },
    { label: "700 - Bold", value: "700" },
    { label: "800 - Extra Bold", value: "800" },
    { label: "900 - Black", value: "900" },
  ];

  const textTransformOptions = [
    { label: "None", value: "none" },
    { label: "Uppercase", value: "uppercase" },
    { label: "Lowercase", value: "lowercase" },
    { label: "Capitalize", value: "capitalize" },
  ];

  const fontStyleOptions = [
    { label: "Normal", value: "normal" },
    { label: "Italic", value: "italic" },
    { label: "Oblique", value: "oblique" },
  ];

  const textDecorationOptions = [
    { label: "None", value: "none" },
    { label: "Underline", value: "underline" },
    { label: "Line-through", value: "line-through" },
    { label: "Overline", value: "overline" },
    { label: "Underline Overline", value: "underline overline" },
  ];

  const transitionTypeOptions = [
    { label: "Ease In Out", value: "ease-in-out" },
    { label: "Ease In", value: "ease-in" },
    { label: "Ease Out", value: "ease-out" },
    { label: "Linear", value: "linear" },
  ];

  // Logic
  useEffect(() => {
    onChange?.(settings);
  }, [settings, onChange]);

  // Helper to handle nested state updates (e.g. fontSize.value)
  type NestedKeys =
    | "fontSize"
    | "lineHeight"
    | "letterSpacing"
    | "wordSpacing"
    | "textTransition";

  const updateNested = (
    key: NestedKeys,
    field: "value" | "unit" | "duration" | "type",
    newValue: string,
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] ?? {}),
        [field]: newValue,
      },
    }));
  };

  const updateField = <K extends keyof TypographySettings>(
    key: K,
    value: TypographySettings[K],
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <s-stack border="base" borderRadius="base">
      <s-stack
        gap="base"
        direction="inline"
        justifyContent="space-between"
        alignItems="center"
        padding="small"
      >
        <s-text>{controlBoxConfig.controlBoxTitle}</s-text>
        <span
          style={{ cursor: "pointer" }}
          onClick={() => {
            setIsExpand(!isExpand);
          }}
        >
          <s-icon
            type={isExpand ? "chevron-up" : "chevron-down"}
            color="subdued"
          />
        </span>
      </s-stack>
      <s-stack
        gap="base"
        display={isExpand ? "block" : ("none" as any)}
        padding="small"
        border="base"
        borderWidth="base none none none"
      >
        {/* Font Family */}
        {controls.fontFamily && (
          <s-select
            label="Font Family"
            value={settings.fontFamily}
            onChange={(e: any) =>
              setSettings({ ...settings, fontFamily: e.target.value })
            }
          >
            {fontFamilyOptions.map((opt) => (
              <s-option key={opt.value} value={opt.value}>
                {opt.label}
              </s-option>
            ))}
          </s-select>
        )}

        {/* Font Weight */}
        {controls.fontWeight && (
          <s-select
            label="Font Weight"
            value={settings.fontWeight}
            onInput={(e: any) =>
              setSettings({ ...settings, fontWeight: e.target.value })
            }
          >
            {fontWeightOptions.map((opt) => (
              <s-option key={opt.value} value={opt.value}>
                {opt.label}
              </s-option>
            ))}
          </s-select>
        )}

        {/* Font Size Group */}
        {controls.fontSize && (
          <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="small">
            <s-grid-item gridColumn="span 6">
              <s-number-field
                label="Font Size"
                value={settings.fontSize.value}
                onInput={(e: any) =>
                  updateNested("fontSize", "value", e.target.value)
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <s-select
                label="Unit"
                value={settings.fontSize.unit}
                onInput={(e: any) =>
                  updateNested("fontSize", "unit", e.target.value)
                }
              >
                {unitOptions.map((opt) => (
                  <s-option key={opt.value} value={opt.value}>
                    {opt.label}
                  </s-option>
                ))}
              </s-select>
            </s-grid-item>
          </s-grid>
        )}

        {/* Line Height Group */}
        {controls.lineHeight && (
          <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="small">
            <s-grid-item gridColumn="span 6">
              <s-number-field
                label="Line Height"
                value={settings.lineHeight.value}
                onInput={(e: any) =>
                  updateNested("lineHeight", "value", e.target.value)
                }
              />
            </s-grid-item>

            <s-grid-item gridColumn="span 6">
              <s-select
                label="Unit"
                value={settings.lineHeight.unit}
                onInput={(e: any) =>
                  updateNested("lineHeight", "unit", e.target.value)
                }
              >
                {unitOptions.map((opt) => (
                  <s-option key={opt.value} value={opt.value}>
                    {opt.label}
                  </s-option>
                ))}
              </s-select>
            </s-grid-item>
          </s-grid>
        )}

        {/* Letter Spacing Group */}
        {controls.letterSpacing && (
          <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="small">
            <s-grid-item gridColumn="span 6">
              <s-number-field
                label="Letter Spacing"
                value={settings.letterSpacing.value}
                onInput={(e: any) =>
                  updateNested("letterSpacing", "value", e.target.value)
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <s-select
                label="Unit"
                value={settings.letterSpacing.unit}
                onInput={(e: any) =>
                  updateNested("letterSpacing", "unit", e.target.value)
                }
              >
                {unitOptions.map((opt) => (
                  <s-option key={opt.value} value={opt.value}>
                    {opt.label}
                  </s-option>
                ))}
              </s-select>
            </s-grid-item>
          </s-grid>
        )}

        {/* Word Spacing Group */}
        {controls.wordSpacing && (
          <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="small">
            <s-grid-item gridColumn="span 6">
              <s-number-field
                label="Word Spacing"
                value={settings.wordSpacing.value}
                onInput={(e: any) =>
                  updateNested("wordSpacing", "value", e.target.value)
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <s-select
                label="Unit"
                value={settings.wordSpacing.unit}
                onInput={(e: any) =>
                  updateNested("wordSpacing", "unit", e.target.value)
                }
              >
                {unitOptions.map((opt) => (
                  <s-option key={opt.value} value={opt.value}>
                    {opt.label}
                  </s-option>
                ))}
              </s-select>
            </s-grid-item>
          </s-grid>
        )}

        {/* Font Style */}
        {controls.fontStyle && (
          <s-select
            label="Font Style"
            value={settings.fontStyle}
            onInput={(e: any) =>
              setSettings({ ...settings, fontStyle: e.target.value })
            }
          >
            {fontStyleOptions.map((opt) => (
              <s-option key={opt.value} value={opt.value}>
                {opt.label}
              </s-option>
            ))}
          </s-select>
        )}

        {/* Text Transform */}
        {controls.textTransform && (
          <s-select
            label="Text Transform"
            value={settings.textTransform}
            onInput={(e: any) =>
              setSettings({ ...settings, textTransform: e.target.value })
            }
          >
            {textTransformOptions.map((opt) => (
              <s-option key={opt.value} value={opt.value}>
                {opt.label}
              </s-option>
            ))}
          </s-select>
        )}

        {controls.textDecoration && (
          <s-stack
            direction="inline"
            justifyContent="space-between"
            alignItems="center"
            gap="base"
          >
            <s-select
              label="Text Decoration"
              value={settings.textDecoration}
              onInput={(e: any) =>
                updateField("textDecoration", e.target.value)
              }
            >
              {textDecorationOptions.map((opt) => (
                <s-option key={opt.value} value={opt.value}>
                  {opt.label}
                </s-option>
              ))}
            </s-select>
          </s-stack>
        )}

        {/* Text Decoration Group */}
        {controls.textAlign && (
          <s-stack
            direction="inline"
            justifyContent="space-between"
            alignItems="center"
            gap="base"
          >
            <s-stack>
              <s-text>Text Align</s-text>
            </s-stack>
            <s-stack
              direction="inline"
              alignItems="center"
              border="base"
              borderRadius="small"
            >
              <span
                style={{ cursor: "pointer" }}
                onClick={() => {
                  updateField("textAlign", "left");
                }}
              >
                <s-stack
                  padding="small-400"
                  border="base"
                  borderWidth="none base none none"
                  background={settings.textAlign === "left" ? "strong" : "base"}
                  borderRadius="small none none small"
                >
                  <s-icon
                    type="text-align-left"
                    color={settings.textAlign === "left" ? "base" : "subdued"}
                  />
                </s-stack>
              </span>
              <span
                style={{ cursor: "pointer" }}
                onClick={() => {
                  updateField("textAlign", "center");
                }}
              >
                <s-stack
                  padding="small-400"
                  border="base"
                  borderWidth="none base none none"
                  background={
                    settings.textAlign === "center" ? "strong" : "base"
                  }
                >
                  <s-icon
                    type="text-align-center"
                    color={settings.textAlign === "center" ? "base" : "subdued"}
                  />
                </s-stack>
              </span>
              <span
                style={{ cursor: "pointer" }}
                onClick={() => {
                  updateField("textAlign", "right");
                }}
              >
                <s-stack
                  padding="small-400"
                  border="base"
                  borderWidth="none base none none"
                  background={
                    settings.textAlign === "right" ? "strong" : "base"
                  }
                >
                  <s-icon
                    type="text-align-right"
                    color={settings.textAlign === "right" ? "base" : "subdued"}
                  />
                </s-stack>
              </span>

              <span
                style={{ cursor: "pointer" }}
                onClick={() => {
                  updateField("textAlign", "justify");
                }}
              >
                <s-stack
                  padding="small-400"
                  border="base"
                  borderWidth="none none none none"
                  background={
                    settings.textAlign === "justify" ? "strong" : "base"
                  }
                  borderRadius="none small small none"
                >
                  <s-icon
                    type="menu"
                    color={
                      settings.textAlign === "justify" ? "base" : "subdued"
                    }
                  />
                </s-stack>
              </span>
            </s-stack>
          </s-stack>
        )}

        <s-grid
          gridTemplateColumns="repeat(2, 1fr)"
          gap="small"
          justifyContent="center"
          padding="small none none none"
          border="base"
          borderWidth="base none none none"
        >
          <s-grid-item gridColumn="span 1">
            {/* Text Color */}
            {controls.textColor && (
              <s-color-field
                label="Text Color"
                name="fontColor"
                placeholder="Select a color"
                value={settings.textColor}
                onChange={(e: any) =>
                  updateField(
                    "textColor",
                    e.target?.value ?? settings.textColor,
                  )
                }
              />
            )}
          </s-grid-item>
          <s-grid-item gridColumn="span 1">
            {/* Text Hover Color */}
            {controls.textHoverColor && (
              <s-color-field
                label="Text Hover Color"
                name="fontColor"
                placeholder="Select a color"
                value={settings.textHoverColor}
                onChange={(e: any) =>
                  updateField(
                    "textHoverColor",
                    e.target?.value ?? settings.textHoverColor,
                  )
                }
              />
            )}
          </s-grid-item>
        </s-grid>

        {/* Transition Group */}
        {controls.textTransition && (
          <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="small">
            <s-grid-item gridColumn="span 6">
              <s-number-field
                label="Transition Duration"
                value={settings.textTransition.duration}
                onInput={(e: any) =>
                  updateNested("textTransition", "duration", e.target.value)
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <s-select
                label="Unit"
                value={settings.textTransition.type}
                onInput={(e: any) =>
                  updateNested("textTransition", "type", e.target.value)
                }
              >
                {transitionTypeOptions.map((opt) => (
                  <s-option key={opt.value} value={opt.value}>
                    {opt.label}
                  </s-option>
                ))}
              </s-select>
            </s-grid-item>
          </s-grid>
        )}
      </s-stack>
    </s-stack>
  );
}

export function typographyToCSS(settings: TypographySettings): string {
  console.log("settings", settings);
  if (!settings) return "";
  let css = "";
  if (settings.fontFamily) css += `font-family: ${settings.fontFamily};`;
  if (settings.fontSize)
    css += `font-size: ${settings.fontSize.value}${settings.fontSize.unit};`;
  if (settings.fontWeight) css += `font-weight: ${settings.fontWeight};`;
  if (settings.textTransform)
    css += `text-transform: ${settings.textTransform};`;
  if (settings.fontStyle) css += `font-style: ${settings.fontStyle};`;
  if (settings.lineHeight)
    css += `line-height: ${settings.lineHeight.value}${settings.lineHeight.unit};`;
  if (settings.letterSpacing)
    css += `letter-spacing: ${settings.letterSpacing.value}${settings.letterSpacing.unit};`;
  if (settings.wordSpacing)
    css += `word-spacing: ${settings.wordSpacing.value}${settings.wordSpacing.unit};`;
  if (settings.textAlign) css += `text-align: ${settings.textAlign};`;
  if (settings.textDecoration)
    css += `text-decoration: ${settings.textDecoration};`;
  if (settings.textColor) css += `color: ${settings.textColor};`;
  if (settings.textTransition?.duration && settings.textTransition?.type) {
    css += `transition: color ${settings.textTransition.duration}ms ${settings.textTransition.type};`;
  }

  console.log("css", css);
  return css.trim();
}

export function typographyToCSSForSelector(
  selector: string,
  settings: TypographySettings,
): string {
  if (!settings) return "";
  let css = `${selector} {`;
  css += typographyToCSS(settings);
  css += "}";
  if (settings.textHoverColor)
    css += `${selector}:hover { color: ${settings.textHoverColor}; }`;
  return css.trim();
}
