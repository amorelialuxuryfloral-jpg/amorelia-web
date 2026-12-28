// Real Google reviews of the Amorelia listing (Places API New, same key as the
// address autocomplete). Runs on the site's own server so the key never
// reaches the browser.
//
// Google forbids storing review content: it is requested each time it is
// shown, never cached. Each call counts against 1,000 free per month; the hard
// cap is the daily GetPlace quota set in Google Cloud. If Google refuses or
// fails, the answer is empty and the home simply hides the section.

export const dynamic = "force-dynamic";

const PLACE_ID = "ChIJrag_UuK52YgRWr5JoRXshoc";
const HEADERS = { "Cache-Control": "no-store" };

type LocalizedText = { text?: string; languageCode?: string };
type GoogleReview = {
  rating?: number;
  text?: LocalizedText;
  originalText?: LocalizedText;
  relativePublishTimeDescription?: string;
  googleMapsUri?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

const empty = () => Response.json({ reviews: [] }, { headers: HEADERS });

export async function GET(req: Request) {
  // Only the site's own pages: keeps other sites and crawlers off the quota.
  if (req.headers.get("sec-fetch-site") !== "same-origin") return empty();

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) return empty();

  const language = new URL(req.url).searchParams.get("lang") === "es" ? "es" : "en";

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=${language}`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
        },
      },
    );
    if (!res.ok) {
      console.error("google-reviews error:", res.status);
      return empty();
    }
    const data = await res.json();
    const reviews = ((data.reviews || []) as GoogleReview[])
      .filter((r) => r.rating && r.authorAttribution?.displayName)
      .map((r) => ({
        author: r.authorAttribution!.displayName!,
        authorUrl: r.authorAttribution!.uri || "",
        photo: r.authorAttribution!.photoUri || "",
        rating: r.rating!,
        text: r.text?.text || r.originalText?.text || "",
        translated: Boolean(
          r.text?.text && r.originalText?.text && r.text.text !== r.originalText.text,
        ),
        when: r.relativePublishTimeDescription || "",
        url: r.googleMapsUri || data.googleMapsUri || "",
      }));
    return Response.json(
      {
        rating: data.rating || 0,
        count: data.userRatingCount || 0,
        url: data.googleMapsUri || "",
        reviews,
      },
      { headers: HEADERS },
    );
  } catch (err) {
    console.error("google-reviews error:", err);
    return empty();
  }
}
