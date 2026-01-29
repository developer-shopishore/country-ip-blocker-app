import { Form, useLoaderData } from "react-router";
import { BASE_TEMPLATE } from "../preview/popup";
import { useState, useEffect, useRef } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "app/db.server";
import {
  TypographyComponent,
  TypographySettings,
  typographyToCSSForSelector,
  typographyToCSS,
} from "../components/Typography";

// loader function
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  const popup = await prisma.popupCustomization.findUnique({
    where: { shop },
    include: { styles: true },
  });

  return { popup };
};

// action function
export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const shop = session.shop;
  const titleTypography = JSON.parse(
    (formData.get("typography.title") as string) || "{}",
  );

  const descriptionTypography = JSON.parse(
    (formData.get("typography.description") as string) || "{}",
  );

  const buttonTypography = JSON.parse(
    (formData.get("typography.button") as string) || "{}",
  );

  const popup = await prisma.popupCustomization.upsert({
    where: { shop },
    update: {
      templateStyle: formData.get("templateStyle") as string,
      title: formData.get("title") as string,
      description: formData.get("desc") as string,
      buttonLabel: formData.get("btn") as string,
    },
    create: {
      shop,
      templateStyle: formData.get("templateStyle") as string,
      title: formData.get("title") as string,
      description: formData.get("desc") as string,
      buttonLabel: formData.get("btn") as string,
    },
  });
  const safeTypography = (value: any) =>
    value && Object.keys(value).length > 0 ? value : null;

  const styles = [
    { section: "TITLE", typography: titleTypography },
    { section: "DESCRIPTION", typography: descriptionTypography },
    { section: "BUTTON", typography: buttonTypography },
    { section: "BOX", backgroundColor: formData.get("boxBg") as string },
  ];

  for (const style of styles) {
    await prisma.popupStyle.upsert({
      where: {
        popupId_section: {
          popupId: popup.id,
          section: style.section as any,
        },
      },
      update: {
        typography:
          style.typography && Object.keys(style.typography).length
            ? style.typography
            : undefined,
        backgroundColor: style.backgroundColor ?? undefined,
      },
      create: {
        popupId: popup.id,
        section: style.section as any,
        typography:
          style.typography && Object.keys(style.typography).length
            ? style.typography
            : null,
        backgroundColor: style.backgroundColor ?? null,
      },
    });
  }

  return { success: true };
};

// COMPONENT //
export default function Popup_customization() {
  //  DRAG AND DROP FILE FUNCTION //
  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setLogoPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };
  // UPLOAD LOGO //
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  // AFTER RESET FORM //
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
    setLogoFile(file);

    // CONVERT TO Base64 //
    const base64 = await fileToBase64(file);

    // Set Base64 as image URL
    setLogoPreview(base64);

    // Attach file to hidden input so <Form> POST still works
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // reset file input
    }
  };

  const { templateStyles } = useLoaderData();
  // savedata to live preview //
  const [savedData, setsavedData] = useState({
    typography: {
      title: {} as TypographySettings,
      description: {} as TypographySettings,
      button: {} as TypographySettings,
    },
    templateStyle: "1",
    title: "Access Redirect",
    desc: "We Apologize,but access to this store is not available in your region.",
    btn: "Go Back",
    style: {
      title: {
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      desc: {
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      button: {
        backgroundColor: "#731212",
        textColor: "#FFFFFF",
      },
      box: {
        backgroundColor: "#dd9595ff",
        textColor: "#FFFFFF",
      },
    },
  });

  //use state //
  const [preview, setPreview] = useState(BASE_TEMPLATE);
  const settings: TypographySettings = {
    fontSize: { value: "16", unit: "px" },
    fontWeight: "600",
    textColor: "#333333",
  };
  const previewStyles = settings ? typographyToCSS(settings) : "";
  const templateStyleMap: Record<string, string> = {
    Minimal: "Minimal",
    Modern: "Modern",
    Bold: "Bold",
    Custom: "Custom",
  };

  // use effect //
  useEffect(() => {
    const titleCSS = typographyToCSSForSelector(
      ".popup-title",
      savedData.typography.title,
    );
    console.log(titleCSS);
    const descriptionCSS = typographyToCSSForSelector(
      ".popup-description",
      savedData.typography.description,
    );

    const buttonCSS = typographyToCSSForSelector(
      ".popup-button",
      savedData.typography.button,
    );

    let updatedPreview = BASE_TEMPLATE.replaceAll("{{title}}", savedData.title)
      .replaceAll("{{desc}}", savedData.desc)
      .replaceAll("{{btn}}", savedData.btn)
      .replaceAll("{{backgroundColor}}", savedData.style.box.backgroundColor)
      .replaceAll("{{buttonColor}}", savedData.style.button.backgroundColor)
      .replaceAll("{{buttonTextColor}}", savedData.style.button.textColor)
      .replaceAll(
        "{{templateStyle}}",
        templateStyleMap[savedData.templateStyle] || "Minimal",
      )

      // live preview upload logo
      .replaceAll("{{logoUrl}}", logoPreview || "")
      .replaceAll(
        "{{typographyStyles}}",
        `<style>
    ${titleCSS}
    ${descriptionCSS}
    ${buttonCSS}
  </style>`,
      );

    setPreview(updatedPreview);
  }, [savedData, logoPreview]);

  return (
    <Form method="post" data-save-bar>
      <input
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const url = URL.createObjectURL(file);
          setLogoPreview(url);
        }}
      />
      <input
        type="hidden"
        name="templateStyle"
        value={savedData.templateStyle}
      />
      <input type="hidden" name="title" value={savedData.title} />
      <input type="hidden" name="desc" value={savedData.desc} />
      <input type="hidden" name="btn" value={savedData.btn} />

      <input
        type="hidden"
        name="boxBg"
        value={savedData.style.box.backgroundColor}
      />
      <input
        type="hidden"
        name="boxColor"
        value={savedData.style.box.textColor}
      />

      <input
        type="hidden"
        name="btnBg"
        value={savedData.style.button.backgroundColor}
      />
      <input
        type="hidden"
        name="btnColor"
        value={savedData.style.button.textColor}
      />

      <s-page heading="Popup Customization">
        <input
          type="hidden"
          name="typography.title"
          value={JSON.stringify(savedData.typography.title)}
        />

        <input
          type="hidden"
          name="typography.description"
          value={JSON.stringify(savedData.typography.description)}
        />

        <input
          type="hidden"
          name="typography.button"
          value={JSON.stringify(savedData.typography.button)}
        />

        <s-section>
          <s-heading>
            <s-stack direction="inline" gap="small">
              <s-icon type="paint-brush-flat" />
              Popup Customization
            </s-stack>
          </s-heading>
          <s-grid gridTemplateColumns="1fr 1fr" gap="small">
            <s-grid-item gridColumn="span 1">
              <s-stack gap="small">
                <s-select
                  label="Template Style"
                  value={savedData.templateStyle}
                  onChange={(e) =>
                    setsavedData({
                      ...savedData,
                      templateStyle: e.currentTarget.value,
                    })
                  }
                >
                  <s-option value="Minimal">Minimal</s-option>
                  <s-option value="Modern">Modern</s-option>
                  <s-option value="Bold">Bold</s-option>
                  <s-option value="Custom">Custom</s-option>
                </s-select>
                <s-text-field
                  label="Title"
                  placeholder="Access Redirect"
                  maxLength={20}
                  value={savedData.title}
                  onInput={(e) =>
                    setsavedData({ ...savedData, title: e.currentTarget.value })
                  }
                />
                <TypographyComponent
                  controlBoxConfig={{
                    controlBoxTitle: "Title Typography Settings",
                  }}
                  onChange={(settings) => {
                    setsavedData((prev) => ({
                      ...prev,
                      typography: {
                        ...prev.typography,
                        title: settings,
                      },
                    }));
                  }}
                />
                <s-text-area
                  label="Description"
                  placeholder="We Apologize,but access to this store is not available in your region."
                  rows={3}
                  maxLength={100}
                  value={savedData.desc}
                  onInput={(e) =>
                    setsavedData({
                      ...savedData,
                      desc: e.currentTarget.value,
                    })
                  }
                />
                <TypographyComponent
                  controlBoxConfig={{
                    controlBoxTitle: "Description Typography Settings",
                  }}
                  onChange={(settings) => {
                    setsavedData((prev) => ({
                      ...prev,
                      typography: {
                        ...prev.typography,
                        description: settings, //  FIXED
                      },
                    }));
                  }}
                />
                <s-text-field
                  label="Button Label"
                  placeholder="Go Back"
                  value={savedData.btn}
                  onInput={(e) =>
                    setsavedData({
                      ...savedData,
                      btn: e.currentTarget.value,
                    })
                  }
                />
                <TypographyComponent
                  controlBoxConfig={{
                    controlBoxTitle: "Button Typography Settings",
                  }}
                  onChange={(settings) => {
                    setsavedData((prev) => ({
                      ...prev,
                      typography: {
                        ...prev.typography,
                        button: settings, //  FIXED
                      },
                    }));
                  }}
                />

                <s-color-field
                  label="Background Color"
                  placeholder="#000000"
                  value={savedData.style.box.backgroundColor}
                  onChange={(e) =>
                    setsavedData({
                      ...savedData,
                      style: {
                        ...savedData.style,
                        box: {
                          ...savedData.style.box,
                          backgroundColor: e.currentTarget.value,
                        },
                      },
                    })
                  }
                />
                <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="small">
                  <s-color-field
                    label="Button Color"
                    placeholder="#000000"
                    value={savedData.style.button.backgroundColor}
                    onChange={(e) =>
                      setsavedData({
                        ...savedData,
                        style: {
                          ...savedData.style,
                          button: {
                            ...savedData.style.button,
                            backgroundColor: e.currentTarget.value,
                          },
                        },
                      })
                    }
                  />
                  <s-color-field
                    label="Button Text Color"
                    placeholder="#FFFFFF"
                    value={savedData.style.button.textColor}
                    onChange={(e) =>
                      setsavedData({
                        ...savedData,
                        style: {
                          ...savedData.style,
                          button: {
                            ...savedData.style.button,
                            textColor: e.currentTarget.value,
                          },
                        },
                      })
                    }
                  />
                </s-grid>
                <s-text>Upload Logo</s-text>
                <s-text>NOTE: Max. image size: 5MB</s-text>
                <s-box
                  padding="large"
                  background="transparent"
                  border="base"
                  borderRadius="base"
                  borderStyle="dashed"
                  borderColor="strong"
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

                    handleImageUpload(file);
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      handleImageUpload(file);
                    }}
                  />

                  {!logoPreview ? (
                    <s-stack alignItems="center">
                      <s-icon type="upload" />
                      <s-text>Drag and Drop</s-text>
                    </s-stack>
                  ) : (
                    <img
                      src={logoPreview}
                      alt="Logo Preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "160px",
                        objectFit: "contain",
                      }}
                    />
                  )}
                </s-box>
              </s-stack>
            </s-grid-item>
            <s-grid-item gridColumn="span 1">
              <s-heading>
                <s-stack direction="inline">
                  <s-icon type="text-title" />
                  Live Preview
                </s-stack>
              </s-heading>
              <iframe
                srcDoc={preview}
                frameBorder="0"
                style={{
                  width: "100%",
                  maxWidth: "100%",
                  maxHeight: "100%",
                  boxSizing: "border-box",
                  height: "100%",
                }}
              ></iframe>
            </s-grid-item>
          </s-grid>
        </s-section>
      </s-page>
    </Form>
  );
}
