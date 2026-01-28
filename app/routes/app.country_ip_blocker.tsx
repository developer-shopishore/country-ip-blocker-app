import { useState } from "react";
import { Form, useActionData, useLoaderData } from "react-router";
import prisma from "app/db.server";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { PrismaClient } from "@prisma/client";
import { authenticate } from "app/shopify.server";
import type { configrationMode } from "@prisma/client";
import { useEffect } from "react";

// Safe JSON parser for FormData arrays
const safeJsonArray = (value: FormDataEntryValue | null): string[] => {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value.toString());
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

//Loader Function
export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);

  const config = await prisma.configration.findUnique({
    where: { shop: session.shop },
  });

  return {
    mode: config?.mode ?? "blacklist",
    countries: config?.country ? JSON.parse(config.country) : [],
    blacklistIp: config?.blacklistIp ? JSON.parse(config.blacklistIp) : [],
    whitelistIp: config?.whitelistIp ? JSON.parse(config.whitelistIp) : [],
    redirectUrl: config?.redirecturl ?? null,
  };
};

//ACTION FUNCTION
export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const country = safeJsonArray(formData.get("countries"));
  const ip = safeJsonArray(formData.get("ip"));
  const redirecturl = formData.get("redirecturl")?.toString() || null;
  const mode = formData.get("countryMode") as configrationMode;

  await prisma.configration.upsert({
    where: { shop: session.shop },
    update: {
      mode,
      country: JSON.stringify(country),
      blacklistIp:
        mode === "blacklist" ? JSON.stringify(ip) : JSON.stringify([]),
      whitelistIp:
        mode === "whitelist" ? JSON.stringify(ip) : JSON.stringify([]),
      redirecturl: mode === "blacklist" ? redirecturl : null,
    },

    create: {
      shop: session.shop,
      mode,
      country: JSON.stringify(country),
      blacklistIp: JSON.stringify(ip),
      whitelistIp: JSON.stringify(ip),

      redirecturl: mode === "blacklist" ? redirecturl : null,
    },
  });

  return {
    toast: {
      message: "Settings saved successfully!",
      active: true,
    },
  };
};

const COUNTRY = [
  { value: "AF", label: "Afghanistan" },
  { value: "AL", label: "Albania" },
  { value: "DZ", label: "Algeria" },
  { value: "AD", label: "Andorra" },
  { value: "AO", label: "Angola" },
  { value: "AG", label: "Antigua and Barbuda" },
  { value: "AR", label: "Argentina" },
  { value: "AM", label: "Armenia" },
  { value: "AU", label: "Australia" },
  { value: "AT", label: "Austria" },
  { value: "AZ", label: "Azerbaijan" },
  { value: "BS", label: "Bahamas" },
  { value: "BH", label: "Bahrain" },
  { value: "BD", label: "Bangladesh" },
  { value: "BB", label: "Barbados" },
  { value: "BY", label: "Belarus" },
  { value: "BE", label: "Belgium" },
  { value: "BZ", label: "Belize" },
  { value: "BJ", label: "Benin" },
  { value: "BT", label: "Bhutan" },
  { value: "BO", label: "Bolivia" },
  { value: "BA", label: "Bosnia and Herzegovina" },
  { value: "BW", label: "Botswana" },
  { value: "BR", label: "Brazil" },
  { value: "BN", label: "Brunei" },
  { value: "BG", label: "Bulgaria" },
  { value: "BF", label: "Burkina Faso" },
  { value: "BI", label: "Burundi" },
  { value: "KH", label: "Cambodia" },
  { value: "CM", label: "Cameroon" },
  { value: "CA", label: "Canada" },
  { value: "CV", label: "Cape Verde" },
  { value: "CF", label: "Central African Republic" },
  { value: "TD", label: "Chad" },
  { value: "CL", label: "Chile" },
  { value: "CN", label: "China" },
  { value: "CO", label: "Colombia" },
  { value: "KM", label: "Comoros" },
  { value: "CG", label: "Congo" },
  { value: "CR", label: "Costa Rica" },
  { value: "HR", label: "Croatia" },
  { value: "CU", label: "Cuba" },
  { value: "CY", label: "Cyprus" },
  { value: "CZ", label: "Czech Republic" },
  { value: "DK", label: "Denmark" },
  { value: "DJ", label: "Djibouti" },
  { value: "DM", label: "Dominica" },
  { value: "DO", label: "Dominican Republic" },
  { value: "EC", label: "Ecuador" },
  { value: "EG", label: "Egypt" },
  { value: "SV", label: "El Salvador" },
  { value: "GQ", label: "Equatorial Guinea" },
  { value: "ER", label: "Eritrea" },
  { value: "EE", label: "Estonia" },
  { value: "ET", label: "Ethiopia" },
  { value: "FJ", label: "Fiji" },
  { value: "FI", label: "Finland" },
  { value: "FR", label: "France" },
  { value: "GA", label: "Gabon" },
  { value: "GM", label: "Gambia" },
  { value: "GE", label: "Georgia" },
  { value: "DE", label: "Germany" },
  { value: "GH", label: "Ghana" },
  { value: "GR", label: "Greece" },
  { value: "GD", label: "Grenada" },
  { value: "GT", label: "Guatemala" },
  { value: "GN", label: "Guinea" },
  { value: "GW", label: "Guinea-Bissau" },
  { value: "GY", label: "Guyana" },
  { value: "HT", label: "Haiti" },
  { value: "HN", label: "Honduras" },
  { value: "HU", label: "Hungary" },
  { value: "IS", label: "Iceland" },
  { value: "IN", label: "India" },
  { value: "ID", label: "Indonesia" },
  { value: "IR", label: "Iran" },
  { value: "IQ", label: "Iraq" },
  { value: "IE", label: "Ireland" },
  { value: "IL", label: "Israel" },
  { value: "IT", label: "Italy" },
  { value: "JM", label: "Jamaica" },
  { value: "JP", label: "Japan" },
  { value: "JO", label: "Jordan" },
  { value: "KZ", label: "Kazakhstan" },
  { value: "KE", label: "Kenya" },
  { value: "KI", label: "Kiribati" },
  { value: "KP", label: "Korea, North" },
  { value: "KR", label: "Korea, South" },
  { value: "KW", label: "Kuwait" },
  { value: "KG", label: "Kyrgyzstan" },
  { value: "LA", label: "Laos" },
  { value: "LV", label: "Latvia" },
  { value: "LB", label: "Lebanon" },
  { value: "LS", label: "Lesotho" },
  { value: "LR", label: "Liberia" },
  { value: "LY", label: "Libya" },
  { value: "LI", label: "Liechtenstein" },
  { value: "LT", label: "Lithuania" },
  { value: "LU", label: "Luxembourg" },
  { value: "MK", label: "Macedonia" },
  { value: "MG", label: "Madagascar" },
  { value: "MW", label: "Malawi" },
  { value: "MY", label: "Malaysia" },
  { value: "MV", label: "Maldives" },
  { value: "ML", label: "Mali" },
  { value: "MT", label: "Malta" },
  { value: "MH", label: "Marshall Islands" },
  { value: "MR", label: "Mauritania" },
  { value: "MU", label: "Mauritius" },
  { value: "MX", label: "Mexico" },
  { value: "FM", label: "Micronesia" },
  { value: "MD", label: "Moldova" },
  { value: "MC", label: "Monaco" },
  { value: "MN", label: "Mongolia" },
  { value: "ME", label: "Montenegro" },
  { value: "MA", label: "Morocco" },
  { value: "MZ", label: "Mozambique" },
  { value: "MM", label: "Myanmar" },
  { value: "NA", label: "Namibia" },
  { value: "NR", label: "Nauru" },
  { value: "NP", label: "Nepal" },
  { value: "NL", label: "Netherlands" },
  { value: "NZ", label: "New Zealand" },
  { value: "NI", label: "Nicaragua" },
  { value: "NE", label: "Niger" },
  { value: "NG", label: "Nigeria" },
  { value: "NO", label: "Norway" },
  { value: "OM", label: "Oman" },
  { value: "PK", label: "Pakistan" },
  { value: "PW", label: "Palau" },
  { value: "PA", label: "Panama" },
  { value: "PG", label: "Papua New Guinea" },
  { value: "PY", label: "Paraguay" },
  { value: "PE", label: "Peru" },
  { value: "PH", label: "Philippines" },
  { value: "PL", label: "Poland" },
  { value: "PT", label: "Portugal" },
  { value: "QA", label: "Qatar" },
  { value: "RO", label: "Romania" },
  { value: "RU", label: "Russia" },
  { value: "RW", label: "Rwanda" },
  { value: "KN", label: "Saint Kitts and Nevis" },
  { value: "LC", label: "Saint Lucia" },
  { value: "VC", label: "Saint Vincent and the Grenadines" },
  { value: "WS", label: "Samoa" },
  { value: "SM", label: "San Marino" },
  { value: "ST", label: "Sao Tome and Principe" },
  { value: "SA", label: "Saudi Arabia" },
  { value: "SN", label: "Senegal" },
  { value: "RS", label: "Serbia" },
  { value: "SC", label: "Seychelles" },
  { value: "SL", label: "Sierra Leone" },
  { value: "SG", label: "Singapore" },
  { value: "SK", label: "Slovakia" },
  { value: "SI", label: "Slovenia" },
  { value: "SB", label: "Solomon Islands" },
  { value: "SO", label: "Somalia" },
  { value: "ZA", label: "South Africa" },
  { value: "SS", label: "South Sudan" },
  { value: "ES", label: "Spain" },
  { value: "LK", label: "Sri Lanka" },
  { value: "SD", label: "Sudan" },
  { value: "SR", label: "Suriname" },
  { value: "SZ", label: "Swaziland" },
  { value: "SE", label: "Sweden" },
  { value: "CH", label: "Switzerland" },
  { value: "SY", label: "Syria" },
  { value: "TW", label: "Taiwan" },
  { value: "TJ", label: "Tajikistan" },
  { value: "TZ", label: "Tanzania" },
  { value: "TH", label: "Thailand" },
  { value: "TL", label: "Timor-Leste" },
  { value: "TG", label: "Togo" },
  { value: "TO", label: "Tonga" },
  { value: "TT", label: "Trinidad and Tobago" },
  { value: "TN", label: "Tunisia" },
  { value: "TR", label: "Turkey" },
  { value: "TM", label: "Turkmenistan" },
  { value: "TV", label: "Tuvalu" },
  { value: "UG", label: "Uganda" },
  { value: "UA", label: "Ukraine" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "GB", label: "United Kingdom" },
  { value: "US", label: "United States" },
  { value: "UY", label: "Uruguay" },
  { value: "UZ", label: "Uzbekistan" },
  { value: "VU", label: "Vanuatu" },
  { value: "VA", label: "Vatican City" },
  { value: "VE", label: "Venezuela" },
  { value: "VN", label: "Vietnam" },
  { value: "YE", label: "Yemen" },
  { value: "ZM", label: "Zambia" },
  { value: "ZW", label: "Zimbabwe" },
];

// COMPONENT START //
export default function Country_ip_blocker(): JSX.Element {
  const {
    mode: savedMode,
    countries: savedCountries,
    blacklistIp: savedBlacklistIp,
    whitelistIp: savedWhitelistIp,
    redirectUrl: savedRedirectUrl,
  } = useLoaderData<typeof loader>();

  const [mode, setMode] = useState<configrationMode>("blacklist");

  type ModeData = {
    countries: string[];
    ip: string[];
  };
  const [dataByMode, setDataByMode] = useState<{
    whitelist: ModeData;
    blacklist: ModeData;
  }>({
    whitelist: { countries: [], ip: [] },
    blacklist: { countries: [], ip: [] },
  });
  const selected = dataByMode[mode].countries;
  const ip = dataByMode[mode].ip;

  const [ipMode, setIpMode] = useState("blacklist");
  const [ipList, setIpList] = useState("whitelist");
  const setModeHandler = (event: Event) => {
    const target = event.target as HTMLElement & { values?: string[] };

    if (target.values && target.values.length > 0) {
      setMode(target.values[0] as configrationMode);
    }
  };
  const appBridge = useAppBridge();

  const openPicker = async () => {
    const picker = await appBridge.picker({
      heading: "Select Countries",
      multiple: true,
      items: COUNTRY.map((country) => ({
        id: country.value,
        heading: country.label,
      })),
    });

    const pickerResult = await picker.selected;

    setDataByMode((prev) => {
      const merged = new Set([
        ...prev[mode].countries,
        ...(pickerResult || []),
      ]);
      return {
        ...prev,
        [mode]: {
          ...prev[mode],
          countries: Array.from(merged),
        },
      };
    });
  };

  const toggleCountry = (code: string) => {
    setDataByMode((prev) => {
      const list = prev[mode].countries;
      const updated = list.includes(code)
        ? list.filter((c) => c !== code)
        : [...list, code];

      return {
        ...prev,
        [mode]: {
          ...prev[mode],
          countries: updated,
        },
      };
    });
  };

  // URL
  const [urlInput, setUrlInput] = useState("");
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  const save = () => {
    if (!urlInput.trim()) return;
    setRedirectUrl(urlInput.trim());
    setUrlInput("");
  };

  const removeUrl = () => {
    setRedirectUrl(null);
  };

  //IP Address
  const [ipInput, setIpInput] = useState("");
  const removeIp = (value: string) => {
    setDataByMode((prev) => ({
      ...prev,
      [mode]: {
        ...prev[mode],
        ip: prev[mode].ip.filter((ip) => ip !== value),
      },
    }));
  };

  // valid ip message
  const addIp = () => {
    const value = ipInput.trim();
    if (!value) return;

    if (!isValidIp(value)) {
      appBridge.toast.show("Please enter a valid IP address", {
        isError: true,
      });
      return;
    }

    setDataByMode((prev) => ({
      ...prev,
      [mode]: {
        ...prev[mode],
        ip: [...new Set([...prev[mode].ip, value])],
      },
    }));

    setIpInput("");
  };

  const isValidIp = (value: string): boolean => {
    const ipV4 =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

    const wildcardIp =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d|\*)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d|\*)){3}$/;

    const cidr =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}\/([0-9]|[1-2]\d|3[0-2])$/;

    return ipV4.test(value) || wildcardIp.test(value) || cidr.test(value);
  };

  // mode
  //redirected
  const [redirected, setRedirected] = useState(true);
  const setRedirectedHandler = (event: Event) => {
    const target = event.target as HTMLElement & { checked: boolean };
    setRedirected(target.checked);
  };
  //USEEFFECT
  const toast = useActionData<{
    toast?: {
      message: string;
      active: boolean;
    };
  }>();
  useEffect(() => {
    if (toast?.toast?.active) {
      appBridge.toast.show(toast.toast.message);
    }
  }, [toast, appBridge]);
  console.log(toast);

  useEffect(() => {
    setDataByMode((prev) => ({
      ...prev,
      blacklist: {
        countries: savedMode === "blacklist" ? savedCountries : [],
        ip: savedBlacklistIp ?? [],
      },
      whitelist: {
        countries: savedMode === "whitelist" ? savedCountries : [],
        ip: savedWhitelistIp ?? [],
      },
    }));

    setMode(savedMode);
    setRedirectUrl(savedRedirectUrl);
    setRedirected(Boolean(savedRedirectUrl));
    setUrlInput(savedRedirectUrl ?? "");
  }, []);

  return (
    <Form method="post" data-save-bar>
      {/* HIDDEN INPUTS */}
      <input
        type="hidden"
        name="countries"
        value={JSON.stringify(dataByMode[mode].countries)}
      />

      <input
        type="hidden"
        name="ip"
        value={JSON.stringify(dataByMode[mode].ip)}
      />
      <input type="hidden" name="redirecturl" value={redirectUrl ?? ""} />
      <input type="hidden" name="countryMode" value={mode} />

      {/* rest of your UI */}
      <s-page heading="Country Blocker">
        {mode === "whitelist" && (
          <s-section padding="base">
            <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="small">
              <s-grid-item gridColumn="span 2">
                <s-heading>Select Country To Allow</s-heading>
              </s-grid-item>

              {/* Add countries dropdown */}
              <s-grid-item gridColumn="span 2">
                <s-button onClick={openPicker}>
                  <s-stack direction="inline">
                    <s-icon type="plus" />
                    Add Countries
                  </s-stack>
                </s-button>
              </s-grid-item>

              {/* Selected chips */}
              <s-grid-item gridColumn="span 2">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "5px",
                  }}
                >
                  {selected.map((country) => (
                    <s-clickable-chip key={country}>
                      <s-stack direction="inline">
                        <span>
                          {COUNTRY.find((c) => c.value === country)?.label} ({" "}
                          {country})
                        </span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={() => toggleCountry(country)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              toggleCountry(country);
                            }
                          }}
                        >
                          <s-icon type="x" />
                        </span>
                      </s-stack>
                    </s-clickable-chip>
                  ))}
                </div>
              </s-grid-item>
            </s-grid>
          </s-section>
        )}
        {mode === "blacklist" && (
          <s-section padding="base">
            <s-grid gridTemplateColumns="repeat(2, 1fr)" gap="small">
              <s-grid-item gridColumn="span 2">
                <s-heading>Select Country To Block</s-heading>
              </s-grid-item>

              {/* Add countries dropdown */}
              <s-grid-item gridColumn="span 2">
                <s-button onClick={openPicker}>
                  <s-stack direction="inline">
                    <s-icon type="plus" />
                    Add Countries
                  </s-stack>
                </s-button>
              </s-grid-item>

              {/* Selected chips */}
              <s-grid-item gridColumn="span 2">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "5px",
                  }}
                >
                  {selected.map((country) => (
                    <s-clickable-chip key={country}>
                      <s-stack direction="inline">
                        <span>
                          {COUNTRY.find((c) => c.value === country)?.label} ({" "}
                          {country})
                        </span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={() => toggleCountry(country)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              toggleCountry(country);
                            }
                          }}
                        >
                          <s-icon type="x" />
                        </span>
                      </s-stack>
                    </s-clickable-chip>
                  ))}
                </div>
              </s-grid-item>

              {/* Redirect toggle */}
              <s-grid-item gridColumn="span 2">
                <s-grid gridTemplateColumns="1fr auto" alignItems="center">
                  <s-heading>Redirect URL</s-heading>
                  <s-switch
                    checked={redirected}
                    onChange={setRedirectedHandler}
                  />
                </s-grid>
              </s-grid-item>
              {redirected == true && (
                <s-grid-item gridColumn="span 2">
                  <s-banner tone="info" dismissible>
                    Visitor will be redirected to the specified URL when
                    blocked.
                  </s-banner>
                  {/* Redirect URL field */}
                  <s-box
                    padding="base"
                    background="subdued"
                    border="base"
                    borderRadius="base"
                  >
                    <s-grid
                      gridTemplateColumns="1fr auto"
                      alignItems="end"
                      gap="base"
                    >
                      <s-url-field
                        label="Redirect Url"
                        placeholder="https://shopify.com/partner"
                        value={urlInput}
                        onInput={(e) => setUrlInput(e.currentTarget.value)}
                      />
                      <s-button type="button" onClick={save}>
                        Save
                      </s-button>
                    </s-grid>
                    {redirectUrl && (
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          flexWrap: "wrap",
                          marginTop: "8px",
                        }}
                      >
                        <s-clickable-chip>
                          <s-stack direction="inline">
                            <span>{redirectUrl}</span>
                            <span
                              role="button"
                              tabIndex={0}
                              onClick={removeUrl}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") removeUrl();
                              }}
                            >
                              <s-icon type="x" />
                            </span>
                          </s-stack>
                        </s-clickable-chip>
                      </div>
                    )}
                  </s-box>
                </s-grid-item>
              )}
            </s-grid>
          </s-section>
        )}
        <s-box slot="aside">
          <s-section>
            <s-heading>Country Blocker</s-heading>
            <s-text>
              Control store access by allowing or blocking visitors from
              specific countries.
            </s-text>
            <s-choice-list values={[mode]} onChange={setModeHandler}>
              <s-choice value="blacklist" selected={mode === "blacklist"}>
                <s-text slot="details">
                  Customers in the blacklist countries will not be able to visit
                  your store.
                </s-text>
                Blacklist
              </s-choice>
              <s-choice value="whitelist" selected={mode === "whitelist"}>
                <s-text slot="details">
                  Only customers in the whitelist countries will be able to
                  visit your store.
                </s-text>
                Whitelist
              </s-choice>
            </s-choice-list>
          </s-section>
        </s-box>
        {mode === "whitelist" && (
          <s-section padding="base">
            <s-grid gridTemplateColumns="1fr auto" alignItems="end">
              <s-grid-item gridColumn="span 2">
                <s-grid
                  gridTemplateColumns="1fr auto"
                  gap="small"
                  alignItems="end"
                >
                  <s-text-field
                    label="Add IP Address to Allow"
                    placeholder="192.168.1.1 or 10.0.*.* or 203.0.113.0/24"
                    value={ipInput}
                    onInput={(e) => setIpInput(e.currentTarget.value)}
                  />
                  <s-button onClick={addIp}>Add IP</s-button>
                </s-grid>

                {/* IP chips */}
                <div
                  style={{
                    marginTop: "8px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                  }}
                >
                  {ip.map((ip) => (
                    <s-clickable-chip key={ip}>
                      <s-stack direction="inline">
                        <span>{ip}</span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={() => removeIp(ip)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              removeIp(ip);
                            }
                          }}
                        >
                          <s-icon type="x" />
                        </span>
                      </s-stack>
                    </s-clickable-chip>
                  ))}
                </div>
              </s-grid-item>
              <s-text>Note:</s-text>
              <br></br>
              <s-text>Single IP: 192.168.1.1</s-text>
              <br></br>
              <s-text>Multiple IPs: Add them one by one</s-text>
              <br></br>
              <s-text>Use wildcards (*) for ranges, e.g. 10.0.*.*</s-text>
              <br></br>
              <s-text>CIDR notation: 203.0.113.0/24</s-text>
            </s-grid>
          </s-section>
        )}
        {mode === "blacklist" && (
          <s-section padding="base">
            <s-grid gridTemplateColumns="1fr auto" alignItems="end">
              <s-grid-item gridColumn="span 2">
                <s-grid
                  gridTemplateColumns="1fr auto"
                  gap="small"
                  alignItems="end"
                >
                  <s-text-field
                    label="Add IP Address to Block"
                    placeholder="192.168.1.1 or 10.0.*.* or 203.0.113.0/24"
                    value={ipInput}
                    onInput={(e) => setIpInput(e.currentTarget.value)}
                  />
                  <s-button onClick={addIp}>Add IP</s-button>
                </s-grid>

                {/* IP chips */}
                <div
                  style={{
                    marginTop: "8px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                  }}
                >
                  {ip.map((ip) => (
                    <s-clickable-chip key={ip}>
                      <s-stack direction="inline">
                        <span>{ip}</span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={() => removeIp(ip)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              removeIp(ip);
                            }
                          }}
                        >
                          <s-icon type="x" />
                        </span>
                      </s-stack>
                    </s-clickable-chip>
                  ))}
                </div>
              </s-grid-item>
              <s-text>Note:</s-text>
              <br></br>
              <s-text>Single IP: 192.168.1.1</s-text>
              <br></br>
              <s-text>Multiple IPs: Add them one by one</s-text>
              <br></br>
              <s-text>Use wildcards (*) for ranges, e.g. 10.0.*.*</s-text>
              <br></br>
              <s-text>CIDR notation: 203.0.113.0/24</s-text>
            </s-grid>
          </s-section>
        )}
      </s-page>
    </Form>
  );
}
