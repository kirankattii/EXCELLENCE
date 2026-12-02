const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "0d4e42df-175a-42b3-9be5-7b939d4ce5fb";

export interface Web3FormsResult {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Submits a FormData payload to Web3Forms from the browser.
 */
export async function submitToWeb3Forms(
  sourceData: FormData,
  options?: { subject?: string; fromName?: string },
): Promise<Web3FormsResult> {
  const payload = new FormData();
  sourceData.forEach((value, key) => {
    payload.append(key, value);
  });

  payload.set("access_key", WEB3FORMS_ACCESS_KEY);
  if (options?.subject) {
    payload.set("subject", options.subject);
  }
  payload.set(
    "from_name",
    options?.fromName ?? "Excellence Education Academy Website",
  );

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      body: payload,
    });

    const data = (await response.json()) as {
      success?: boolean;
      message?: string;
    };

    if (response.ok && data.success !== false) {
      return {
        success: true,
        message: data.message || "Your message has been sent.",
      };
    }

    return {
      success: false,
      error: data.message || "Failed to submit form. Please try again.",
    };
  } catch {
    return {
      success: false,
      error: "Something went wrong. Please check your connection and try again.",
    };
  }
}
