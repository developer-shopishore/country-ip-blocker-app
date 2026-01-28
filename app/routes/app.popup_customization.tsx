import { Form, useLoaderData } from "react-router";
import { BASE_TEMPLATE } from "../preview/popup";
import { useState, useEffect, useRef } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "app/db.server";

// loader function
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  const popup = await prisma.popupCustomization.findUnique({
    where: { shop },
    include: {
      styles: true,
    },
  });

  return { popup };
};

// action function
export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const shop = session.shop;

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

  const styles = [
    {
      section: "TITLE",
      fontSize: Number(formData.get("titleFontSize")),
      backgroundColor: formData.get("titleBg") as string,
      textColor: formData.get("titleColor") as string,
    },
    {
      section: "DESCRIPTION",
      fontSize: Number(formData.get("descFontSize")),
      backgroundColor: formData.get("descBg") as string,
      textColor: formData.get("descColor") as string,
    },
    {
      section: "BUTTON",
      fontSize: Number(formData.get("btnFontSize")),
      backgroundColor: formData.get("btnBg") as string,
      textColor: formData.get("btnColor") as string,
    },
    {
      section: "BOX",
      backgroundColor: formData.get("boxBg") as string,
      textColor: formData.get("boxColor") as string,
    },
  ];

  for (const style of styles) {
    await prisma.popupStyle.upsert({
      where: {
        popupId_section: {
          popupId: popup.id,
          section: style.section as any,
        },
      },
      update: style,
      create: {
        popupId: popup.id,
        ...style,
      },
    });
  }

  return { success: true };
};

// COMPONENT //
export default function Popup_customization() {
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
    templateStyle: "1",
    fontSize: "1",
    title: "Access Redirect",
    desc: "We Apologize,but access to this store is not available in your region.",
    btn: "Go Back",
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    buttonColor: "#000000",
    buttonTextColor: "#FFFFFF",

    style: {
      title: {
        fontSize: "Large",
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      desc: {
        fontSize: "Large",
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      button: {
        fontSize: "Large",
        backgroundColor: "#731212",
        textColor: "#FFFFFF",
      },
      box: {
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
    },
  });
  // reset all data in form //
  const initialData = {
    templateStyle: "1",
    fontSize: "1",
    title: "Access Redirect",
    desc: "We Apologize,but access to this store is not available in your region.",
    btn: "Go Back",
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    buttonColor: "#000000",
    buttonTextColor: "#FFFFFF",
    style: {
      title: {
        fontSize: "Large",
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      desc: {
        fontSize: "Large",
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      button: {
        fontSize: "Large",
        backgroundColor: "#731212",
        textColor: "#FFFFFF",
      },
      box: { backgroundColor: "#000000", textColor: "#FFFFFF" },
    },
  };

  //use state //
  const [preview, setPreview] = useState(BASE_TEMPLATE);
  const fontSizeMap: Record<string, string> = {
    1: "24px",
    2: "18px",
    3: "14px",
  };
  const templateStyleMap: Record<string, string> = {
    1: "Minimal",
    2: "Modern",
    3: "Bold",
    4: "Custom",
  };
  // use effect //
  useEffect(() => {
    let updatedPreview = BASE_TEMPLATE.replaceAll("{{title}}", savedData.title)
      .replaceAll("{{desc}}", savedData.desc)
      .replaceAll("{{btn}}", savedData.btn)
      .replaceAll("{{backgroundColor}}", savedData.style.box.backgroundColor)
      .replaceAll("{{textColor}}", savedData.style.box.textColor)
      .replaceAll("{{buttonColor}}", savedData.style.button.backgroundColor)
      .replaceAll("{{buttonTextColor}}", savedData.style.button.textColor)
      .replaceAll(
        "{{templateStyle}}",
        templateStyleMap[savedData.templateStyle] || "Minimal",
      )
      .replaceAll("{{fontSize}}", fontSizeMap[savedData.fontSize] || "16px")
      // live preview upload logo
      .replaceAll("{{logoUrl}}", logoPreview || "");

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
                  <s-option value="1">Minimal</s-option>
                  <s-option value="2">Modern</s-option>
                  <s-option value="3">Bold</s-option>
                  <s-option value="4">Custom</s-option>
                </s-select>
                <s-text-field
                  label="Title"
                  placeholder="Access Redirect"
                  value={savedData.title}
                  onInput={(e) =>
                    setsavedData({ ...savedData, title: e.currentTarget.value })
                  }
                />
                <s-text-area
                  label="Description"
                  placeholder="We Apologize,but access to this store is not available in your region."
                  rows={3}
                  value={savedData.desc}
                  onInput={(e) =>
                    setsavedData({
                      ...savedData,
                      desc: e.currentTarget.value,
                    })
                  }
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
                <s-select
                  label="Font Size"
                  value={savedData.fontSize}
                  onChange={(e) =>
                    setsavedData({
                      ...savedData,
                      fontSize: e.currentTarget.value,
                    })
                  }
                >
                  <s-option value="1">Large</s-option>
                  <s-option value="2">Medium</s-option>
                  <s-option value="3">Small</s-option>
                </s-select>
                <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="small">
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
                  <s-color-field
                    label="Text Color"
                    placeholder="#FFFFFF"
                    value={savedData.style.box.textColor}
                    onChange={(e) =>
                      setsavedData({
                        ...savedData,
                        style: {
                          ...savedData.style,
                          box: {
                            ...savedData.style.box,
                            textColor: e.currentTarget.value,
                          },
                        },
                      })
                    }
                  />
                </s-grid>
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
                <s-box
                  padding="base"
                  background="subdued"
                  border="base"
                  borderRadius="base"
                >
                  <label style={{ display: "block", cursor: "pointer" }}>
                    Upload logo image
                    <input
                      ref={fileInputRef} // <- attach ref here
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        setLogoFile(file);
                        setLogoPreview(URL.createObjectURL(file));
                      }}
                    />
                  </label>
                  {logoPreview && (
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      style={{ marginTop: 12, maxWidth: 120 }}
                    />
                  )}
                </s-box>

                <s-button
                  icon="reset"
                  onClick={() => {
                    setsavedData(initialData); // reset form state
                    setLogoFile(null); // reset logo file
                    setLogoPreview(""); // reset logo preview
                  }}
                >
                  Reset
                </s-button>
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
