import { Form, useLoaderData } from "react-router";
import { BASE_TEMPLATE } from "../preview/popup";
import { useState, useEffect } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
// loader function to get template styles
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const templateStyles = [
    { value: "Minimal", label: "Minimal" },
    { value: "Modern", label: "Modern" },
    { value: "Bold", label: "Bold" },
    { value: "Custom", label: "Custom" },
  ];
  return { templateStyles };
};
// action function to save template styles
export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const data = await request.formData();
  const templateStyle = data.get("templateStyle");
  const fontSize = data.get("fontSize");
  const title = data.get("title");
  const desc = data.get("desc");
  const btn = data.get("btn");
  const backgroundColor = data.get("backgroundColor");
  const textColor = data.get("textColor");
  const buttonColor = data.get("buttonColor");
  const buttonTextColor = data.get("buttonTextColor");
  const style = data.get("style");
  return {
    templateStyle,
    fontSize,
    title,
    desc,
    btn,
    backgroundColor,
    textColor,
    buttonColor,
    buttonTextColor,
    style,
  };
};
//component
export default function Popup_customization() {
  const { templateStyles } = useLoaderData();
  const [popUpData, setPopUpData] = useState({
    templateStyle: "Minimal",
    fontSize: "Large",
    title: "Access Redirect",
    desc: "We Apologize,but access to this store is not available in your region.",
    btn: "Customize your button label",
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
      description: {
        fontSize: "Large",
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      button: {
        fontSize: "Large",
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
      box: {
        backgroundColor: "#000000",
        textColor: "#FFFFFF",
      },
    },
  });
  const [preview, setPreview] = useState(BASE_TEMPLATE);

  useEffect(() => {
    let updatedPreview = BASE_TEMPLATE.replace("{{title}}", popUpData.title)
      .replace("{{desc}}", popUpData.desc)
      .replace("{{btn}}", popUpData.btn)
      .replace("{{backgroundColor}}", popUpData.style.box.backgroundColor)
      .replace("{{textColor}}", popUpData.style.box.textColor)
      .replace("{{buttonColor}}", popUpData.style.button.backgroundColor)
      .replace("{{buttonTextColor}}", popUpData.style.button.textColor)
      .replace("{{fontSize}}", popUpData.style.title.fontSize)
      .replace("{{fontSize}}", popUpData.style.description.fontSize)
      .replace("{{fontSize}}", popUpData.style.button.fontSize);

    setPreview(updatedPreview);
  }, [
    popUpData.title,
    popUpData.desc,
    popUpData.btn,
    popUpData.style.box.backgroundColor,
    popUpData.style.box.textColor,
    popUpData.style.button.backgroundColor,
    popUpData.style.button.textColor,
    popUpData.style.title.fontSize,
    popUpData.style.description.fontSize,
    popUpData.style.button.fontSize,
  ]);

  return (
    <Form method="post" data-save-bar>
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
                  value={popUpData.templateStyle}
                  onChange={(e) =>
                    setPopUpData({
                      ...popUpData,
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
                  value={popUpData.title}
                  onInput={(e) =>
                    setPopUpData({ ...popUpData, title: e.currentTarget.value })
                  }
                />
                <s-text-area
                  label="Description"
                  placeholder="We Apologize,but access to this store is not available in your region."
                  rows={3}
                  value={popUpData.desc}
                  onInput={(e) =>
                    setPopUpData({
                      ...popUpData,
                      desc: e.currentTarget.value,
                    })
                  }
                />
                <s-text-field
                  label="Button Label"
                  placeholder="Customize your button label"
                  value={popUpData.btn}
                  onInput={(e) =>
                    setPopUpData({
                      ...popUpData,
                      btn: e.currentTarget.value,
                    })
                  }
                />
                <s-select
                  label="Font Size"
                  value={popUpData.fontSize}
                  onChange={(e) =>
                    setPopUpData({
                      ...popUpData,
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
                    value={popUpData.style.box.backgroundColor}
                    onChange={(e) =>
                      setPopUpData({
                        ...popUpData,
                        style: {
                          ...popUpData.style,
                          box: {
                            ...popUpData.style.box,
                            backgroundColor: e.currentTarget.value,
                          },
                        },
                      })
                    }
                  />
                  <s-color-field
                    label="Text Color"
                    placeholder="#FFFFFF"
                    value={popUpData.style.box.textColor}
                    onChange={(e) =>
                      setPopUpData({
                        ...popUpData,
                        style: {
                          ...popUpData.style,
                          box: {
                            ...popUpData.style.box,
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
                    value={popUpData.style.button.backgroundColor}
                    onChange={(e) =>
                      setPopUpData({
                        ...popUpData,
                        style: {
                          ...popUpData.style,
                          button: {
                            ...popUpData.style.button,
                            backgroundColor: e.currentTarget.value,
                          },
                        },
                      })
                    }
                  />
                  <s-color-field
                    label="Button Text Color"
                    placeholder="#FFFFFF"
                    value={popUpData.style.button.textColor}
                    onChange={(e) =>
                      setPopUpData({
                        ...popUpData,
                        style: {
                          ...popUpData.style,
                          button: {
                            ...popUpData.style.button,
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
                  <s-drop-zone
                    label="Upload Logo"
                    accessibilityLabel="Upload image of type jpg, png, or gif"
                    accept=".jpg,.png,.gif"
                    multiple
                    onInput={(event) =>
                      console.log("onInput", event.currentTarget?.value)
                    }
                    onChange={(event) =>
                      console.log("onChange", event.currentTarget?.value)
                    }
                    onDropRejected={(event) =>
                      console.log("onDropRejected", event.currentTarget?.value)
                    }
                  />
                </s-box>
                <s-button icon="refresh" variant="primary">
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
