import { Form, useLoaderData } from "react-router";
import { useEffect, useRef, useState } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "app/db.server";
import { BASE_TEMPLATE } from "../preview/popup";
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
  const fileRef = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState("");

  const [data, setData] = useState({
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

  /* ---------- Helpers ---------- */
  const update = (key: string, value: any) =>
    setData((p) => ({ ...p, [key]: value }));

  const updateNested = (path: string[], value: any) =>
    setData((p: any) => {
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
      ${typographyToCSSForSelector(".popup-title", data.typography.title)}
      ${typographyToCSSForSelector(".popup-description", data.typography.description)}
      ${typographyToCSSForSelector(".popup-button", data.typography.button)}
    `;

    setPreview(
      BASE_TEMPLATE.replaceAll("{{title}}", data.title)
        .replaceAll("{{desc}}", data.desc)
        .replaceAll("{{btn}}", data.btn)
        .replaceAll("{{backgroundColor}}", data.style.box.backgroundColor)
        .replaceAll("{{buttonColor}}", data.style.button.backgroundColor)
        .replaceAll("{{buttonTextColor}}", data.style.button.textColor)
        .replaceAll("{{templateStyle}}", data.templateStyle)
        .replaceAll("{{logoUrl}}", logo)
        .replaceAll("{{typographyStyles}}", `<style>${css}</style>`),
    );
  }, [data, logo]);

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
        <input key={k} type="hidden" name={k} value={(data as any)[k]} />
      ))}

      <input
        type="hidden"
        name="boxBg"
        value={data.style.box.backgroundColor}
      />

      <input
        type="hidden"
        name="typography.title"
        value={JSON.stringify(data.typography.title)}
      />
      <input
        type="hidden"
        name="typography.description"
        value={JSON.stringify(data.typography.description)}
      />
      <input
        type="hidden"
        name="typography.button"
        value={JSON.stringify(data.typography.button)}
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
                value={data.templateStyle}
                onChange={(e) => update("templateStyle", e.currentTarget.value)}
              >
                {["Minimal", "Modern", "Bold", "Custom"].map((v) => (
                  <s-option key={v} value={v}>
                    {v}
                  </s-option>
                ))}
              </s-select>

              <s-text-field
                label="Title"
                value={data.title}
                maxLength={30}
                onInput={(e) => update("title", e.currentTarget.value)}
              />
              <TypographyComponent
                controlBoxConfig={{ controlBoxTitle: "Title Typography" }}
                onChange={(v) => updateNested(["typography", "title"], v)}
              />

              <s-text-area
                label="Description"
                value={data.desc}
                maxLength={150}
                onInput={(e) => update("desc", e.currentTarget.value)}
              />
              <TypographyComponent
                controlBoxConfig={{ controlBoxTitle: "Description Typography" }}
                onChange={(v) => updateNested(["typography", "description"], v)}
              />

              <s-text-field
                label="Button"
                value={data.btn}
                maxLength={15}
                onInput={(e) => update("btn", e.currentTarget.value)}
              />
              <TypographyComponent
                controlBoxConfig={{ controlBoxTitle: "Button Typography" }}
                onChange={(v) => updateNested(["typography", "button"], v)}
              />
              <s-text>Upload Logo</s-text>
              <s-box
                border="base"
                borderStyle="dashed"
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
              <s-text>
                <s-stack direction="inline">
                  <s-icon type="text-title" />
                  Live Preview
                </s-stack>
              </s-text>
              <iframe
                srcDoc={preview}
                title="Popup Preview"
                style={{
                  width: "100%",
                  height: "290px",
                  border: "none",
                }}
              />
            </s-grid-item>
          </s-grid>
        </s-section>
      </s-page>
    </Form>
  );
}
