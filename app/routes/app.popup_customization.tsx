import { data, Form, useLoaderData } from "react-router";
import { useEffect, useRef, useState } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "app/db.server";
import { BASE_TEMPLATE } from "../preview/popup";
import { BASE_TEMPLATE1 } from "../preview/popup1";
import {
  TypographyComponent,
  TypographySettings,
  typographyToCSSForSelector,
} from "../components/Typography";

/* ===================== LOADER ===================== */
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);

  const popup = await prisma.popupCustomization.findUnique({
    where: { shop: session.shop },
    include: { styles: true },
  });

  return { popup };
};

/* ===================== ACTION ===================== */
export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const form = await request.formData();
  const shop = session.shop;

  const parseJSON = (key: string) =>
    JSON.parse((form.get(key) as string) || "{}");

  const popup = await prisma.popupCustomization.upsert({
    where: { shop },
    update: {
      templateStyle: form.get("templateStyle") as string,
      title: form.get("title") as string,
      description: form.get("desc") as string,
      buttonLabel: form.get("btn") as string,
    },
    create: {
      shop,
      templateStyle: form.get("templateStyle") as string,
      title: form.get("title") as string,
      description: form.get("desc") as string,
      buttonLabel: form.get("btn") as string,
    },
  });

  const styles = [
    { section: "TITLE", typography: parseJSON("typography.title") },
    { section: "DESCRIPTION", typography: parseJSON("typography.description") },
    { section: "BUTTON", typography: parseJSON("typography.button") },
    { section: "BOX", backgroundColor: form.get("boxBg") },
    { section: "BUTTON", buttonColor: form.get("buttonColor") },
  ];

  for (const style of styles) {
    await prisma.popupStyle.upsert({
      where: {
        popupId_section: { popupId: popup.id, section: style.section as any },
      },
      update: {
        typography: style.typography || undefined,
        backgroundColor: style.backgroundColor as string | undefined,
      },
      create: {
        popupId: popup.id,
        section: style.section as any,
        typography: style.typography || null,
        backgroundColor: (style.backgroundColor as string) || null,
      },
    });
  }

  return { success: true };
};

/* ===================== COMPONENT ===================== */
export default function PopupCustomization() {
  const [step1, setStep1] = useState(false);
  const [step2, setStep2] = useState(false);
  const [step3, setStep3] = useState(false);
  const [mobileView, setMobileView] = useState(false);
  const [desktopView, setDesktopView] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState("");

  const [popupData, setPopupData] = useState({
    templateStyle: "Minimal",
    title: "Access Redirect",
    desc: "We apologize, access is not available in your region.",
    btn: "Go Back",
    typography: {
      title: {} as TypographySettings,
      description: {} as TypographySettings,
      button: {} as TypographySettings,
    },
    style: {
      box: { backgroundColor: "#dd9595ff" },
      button: { backgroundColor: "#731212", textColor: "#FFFFFF" },
    },
  });

  const [preview, setPreview] = useState(BASE_TEMPLATE);
  const [preview1, setPreview1] = useState(BASE_TEMPLATE1);

  /* ---------- Helpers ---------- */
  const update = (key: string, value: any) =>
    setPopupData((p) => ({ ...p, [key]: value }));

  const updateNested = (path: string[], value: any) =>
    setPopupData((p: any) => {
      const copy = structuredClone(p);
      let ref = copy;
      path.slice(0, -1).forEach((k) => (ref = ref[k]));
      ref[path.at(-1)!] = value;
      return copy;
    });

  const handleImage = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) return alert("Max 5MB");

    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result as string);
    reader.readAsDataURL(file);
  };

  /* ---------- Live Preview ---------- */
  useEffect(() => {
    const css = `
      ${typographyToCSSForSelector(".popup-title", popupData.typography.title)}
      ${typographyToCSSForSelector(".popup-description", popupData.typography.description)}
      ${typographyToCSSForSelector(".popup-button", popupData.typography.button)}
    `;

    setPreview(
      BASE_TEMPLATE.replaceAll("{{title}}", popupData.title)
        .replaceAll("{{desc}}", popupData.desc)
        .replaceAll("{{btn}}", popupData.btn)
        .replaceAll("{{backgroundColor}}", popupData.style.box.backgroundColor)
        .replaceAll("{{buttonColor}}", popupData.style.button.backgroundColor)
        .replaceAll("{{templateStyle}}", popupData.templateStyle)
        .replaceAll("{{logoUrl}}", logo)
        .replaceAll("{{typographyStyles}}", `<style>${css}</style>`),
    );
  }, [popupData, logo]);

  useEffect(() => {
    const css = `
      ${typographyToCSSForSelector(".popup-title1", popupData.typography.title)}
      ${typographyToCSSForSelector(".popup-description1", popupData.typography.description)}
      ${typographyToCSSForSelector(".popup-button1", popupData.typography.button)}
    `;

    setPreview(
      BASE_TEMPLATE1.replaceAll("{{title1}}", popupData.title)
        .replaceAll("{{desc1}}", popupData.desc)
        .replaceAll("{{btn1}}", popupData.btn)
        .replaceAll("{{backgroundColor1}}", popupData.style.box.backgroundColor)
        .replaceAll("{{buttonColor1}}", popupData.style.button.backgroundColor)
        .replaceAll("{{templateStyle1}}", popupData.templateStyle)
        .replaceAll("{{logoUrl1}}", logo)
        .replaceAll("{{typographyStyles1}}", `<style>${css}</style>`),
    );
  }, [popupData, logo]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  };
  const handleLogoDrop = async (event: CustomEvent<any>) => {
    const { acceptedFiles, rejectedFiles } = event.detail;

    if (rejectedFiles?.length) {
      console.log("Rejected files:", rejectedFiles);
      return;
    }

    if (!acceptedFiles?.length) return;

    const file = acceptedFiles[0];
    const base64 = await fileToBase64(file);
    setLogo(base64);
  };
  /* ===================== JSX ===================== */
  return (
    <Form method="post" data-save-bar>
      {/* hidden fields */}
      {["templateStyle", "title", "desc", "btn"].map((k) => (
        <input key={k} type="hidden" name={k} value={(popupData as any)[k]} />
      ))}

      <input
        type="hidden"
        name="boxBg"
        value={popupData.style.box.backgroundColor}
      />

      <input
        type="hidden"
        name="typography.title"
        value={JSON.stringify(popupData.typography.title)}
      />
      <input
        type="hidden"
        name="typography.description"
        value={JSON.stringify(popupData.typography.description)}
      />
      <input
        type="hidden"
        name="typography.button"
        value={JSON.stringify(popupData.typography.button)}
      />

      <s-page heading="Popup Customization">
        <s-section>
          <s-heading>
            <s-stack direction="inline" gap="small">
              <s-icon type="paint-brush-flat" />
              Popup Customization
            </s-stack>
          </s-heading>
          <s-grid gridTemplateColumns="1fr 1fr" gap="small">
            {/* LEFT */}
            <s-stack gap="small">
              <s-select
                label="Template Style"
                value={popupData.templateStyle}
                onChange={(e) => update("templateStyle", e.currentTarget.value)}
              >
                {["Minimal", "Modern", "Bold", "Custom"].map((v) => (
                  <s-option key={v} value={v}>
                    {v}
                  </s-option>
                ))}
              </s-select>
              <s-box padding="small" border="base" borderRadius="small">
                <s-grid
                  gridTemplateColumns="1fr auto auto"
                  gap="small-300"
                  alignItems="center"
                >
                  <s-heading>Title Management</s-heading>

                  <s-button
                    accessibilityLabel="Toggle setup guide"
                    variant="tertiary"
                    tone="neutral"
                    icon={step1 ? "chevron-up" : "chevron-down"}
                    onClick={() => setStep1(!step1)}
                  />
                </s-grid>
                {step1 && (
                  <>
                    <s-stack gap="small">
                      <s-text-field
                        label="Title"
                        value={popupData.title}
                        maxLength={30}
                        onInput={(e) => update("title", e.currentTarget.value)}
                      />
                      <TypographyComponent
                        controlBoxConfig={{
                          controlBoxTitle: "Title Typography",
                        }}
                        onChange={(v) =>
                          updateNested(["typography", "title"], v)
                        }
                      />
                    </s-stack>
                  </>
                )}
              </s-box>
              <s-box padding="small" border="base" borderRadius="small">
                <s-grid
                  gridTemplateColumns="1fr auto auto"
                  gap="small-300"
                  alignItems="center"
                >
                  <s-heading>Description Management</s-heading>

                  <s-button
                    accessibilityLabel="Toggle setup guide"
                    variant="tertiary"
                    tone="neutral"
                    icon={step2 ? "chevron-up" : "chevron-down"}
                    onClick={() => setStep2(!step2)}
                  />
                </s-grid>
                {step2 && (
                  <>
                    <s-stack gap="small">
                      <s-text-area
                        label="Description"
                        value={popupData.desc}
                        maxLength={150}
                        onInput={(e) => update("desc", e.currentTarget.value)}
                      />

                      <TypographyComponent
                        controlBoxConfig={{
                          controlBoxTitle: "Description Typography",
                        }}
                        onChange={(v) =>
                          updateNested(["typography", "description"], v)
                        }
                      />
                    </s-stack>
                  </>
                )}
              </s-box>
              <s-box padding="small" border="base" borderRadius="small">
                <s-grid
                  gridTemplateColumns="1fr auto auto"
                  gap="small-300"
                  alignItems="center"
                >
                  <s-heading>Button Management</s-heading>

                  <s-button
                    accessibilityLabel="Toggle setup guide"
                    variant="tertiary"
                    tone="neutral"
                    icon={step3 ? "chevron-up" : "chevron-down"}
                    onClick={() => setStep3(!step3)}
                  />
                </s-grid>
                {step3 && (
                  <>
                    <s-stack gap="small">
                      <s-text-field
                        label="Button"
                        value={popupData.btn}
                        onInput={(e) => update("btn", e.currentTarget.value)}
                      />

                      <TypographyComponent
                        controlBoxConfig={{
                          controlBoxTitle: "Button Typography",
                        }}
                        onChange={(v) =>
                          updateNested(["typography", "button"], v)
                        }
                      />
                    </s-stack>
                  </>
                )}
              </s-box>
              <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="small">
                <s-color-field
                  name="backgroundColor"
                  label="Background Color"
                  value={popupData.style.box.backgroundColor}
                  onChange={(e) =>
                    setPopupData({
                      ...popupData,
                      style: {
                        ...popupData.style,
                        box: {
                          ...popupData.style.box,
                          backgroundColor: e.currentTarget.value,
                        },
                      },
                    })
                  }
                />
                <s-color-field
                  name="buttonColor"
                  label="Button Color"
                  value={popupData.style.button.backgroundColor}
                  onChange={(e) =>
                    setPopupData({
                      ...popupData,
                      style: {
                        ...popupData.style,
                        button: {
                          ...popupData.style.button,
                          backgroundColor: e.currentTarget.value,
                        },
                      },
                    })
                  }
                />
              </s-grid>
              <s-text>Upload Logo</s-text>
              <s-box
                border="base"
                borderStyle="dashed"
                borderColor="strong"
                padding="large"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const file = e.dataTransfer.files?.[0];
                  if (!file) return;
                  handleImage(file);
                }}
              >
                <input
                  ref={fileInputRef}
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImage(e.target.files?.[0])}
                />
                {logo ? (
                  <img src={logo} style={{ maxHeight: 120 }} />
                ) : (
                  <>
                    <s-stack alignItems="center">
                      <s-icon type="upload" />
                      <s-text>Upload Logo</s-text>
                    </s-stack>
                  </>
                )}
              </s-box>
            </s-stack>

            {/* RIGHT */}

            <s-grid-item gridColumn="span 1">
              <s-stack direction="inline" justifyContent="space-between">
                <s-stack direction="inline">
                  <s-icon type="text-title" />
                  Live Preview
                </s-stack>
                <s-stack direction="inline" gap="small-400" alignItems="end">
                  <s-icon
                    onClick={() => {
                      setMobileView(true);
                      setDesktopView(false);
                    }}
                    type="mobile"
                  />
                  <s-icon
                    onClick={() => {
                      setMobileView(false);
                      setDesktopView(true);
                    }}
                    type="desktop"
                  />
                </s-stack>
              </s-stack>
              {/* DESKTOP VIEW */}
              {desktopView && (
                <iframe
                  srcDoc={preview}
                  title="Popup Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              )}
              {/* MOBILE VIEW */}
              {mobileView && (
                <iframe
                  srcDoc={preview1}
                  title="Popup Preview1"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              )}
            </s-grid-item>
          </s-grid>
        </s-section>
      </s-page>
    </Form>
  );
}
