type GoogleForm = {
  id: string;
  fields: Record<string, string>;
};

export const WINKEY_FORM: GoogleForm = {
  id: "1FAIpQLSfnFfKY9k1q0bn9D4OXoOBuiadT4ym5E3EFaCxZsa4j14qG2Q",
  fields: {
    name: "entry.1933057890",
    company: "entry.639469539",
    email: "entry.1801198935",
    tel: "entry.1578762008",
    content: "entry.473236620",
  },
};

export const WINMORE_JP_FORM: GoogleForm = {
  id: "1FAIpQLSeYSNrTVf6bbqduNf2re_hq7UbreU1BdcGk89zmxU0kNDEl0Q",
  fields: {
    name: "entry.1933057890",
    company: "entry.639469539",
    tel: "entry.1578762008",
    email: "entry.1801198935",
    type: "entry.1156808197",
    content: "entry.473236620",
  },
};

export async function sendForm(
  data: FormData,
  form: GoogleForm = WINKEY_FORM,
): Promise<"done" | "error"> {
  const body = (Array.from(data.entries()) as Array<[string, string | number]>)
    .flatMap(
      ([name, value]) =>
        `${form.fields[name] ?? name}=${encodeURIComponent(value)}`,
    )
    .join("&");

  try {
    return await fetch(
      `https://docs.google.com/forms/d/e/${form.id}/formResponse`,
      {
        method: "POST",
        mode: "no-cors",
        headers: new Headers({
          "Content-Type": "application/x-www-form-urlencoded",
        }),
        body,
      },
    ).then((res) => "done");
  } catch (e) {
    console.error(e);
    return "error";
  }
}
