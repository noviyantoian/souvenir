#!/usr/bin/env python3
"""Generate Kayana Souvenir landing-page assets via fal.ai nano-banana-2 (concurrent)."""
import json, os, urllib.request, concurrent.futures

FAL_KEY = os.environ["FAL_KEY"]
OUT = os.path.join(os.path.dirname(__file__), "assets", "img")
os.makedirs(OUT, exist_ok=True)

STYLE = ("professional product photography, soft warm natural daylight, "
         "cream linen and warm paper background, terracotta and warm neutral palette, "
         "minimal tasteful styling, high detail, shallow depth of field, premium e-commerce look, no text")

PORTRAIT = ("photorealistic candid portrait headshot, soft natural light, "
            "plain warm neutral background, friendly genuine smile, looking at camera, 50mm")

JOBS = [
    ("hero", "16:9",
     "editorial flat-lay of an assortment of elegant custom gift souvenirs and party favors: "
     "kraft gift boxes tied with thin ribbon, small amber soy candles, a mini potted succulent, "
     "a custom tumbler, scattered dried flowers, arranged on warm cream linen, generous empty negative space, " + STYLE),
    ("favor-pernikahan", "1:1",
     "a single elegant wedding favor, small kraft box tied with thin satin ribbon, a dried flower sprig and a round thank-you tag, " + STYLE),
    ("lilin", "1:1",
     "a scented soy candle in an amber glass jar with a minimalist kraft label, gentle flame, dried eucalyptus beside it, " + STYLE),
    ("tumbler", "1:1",
     "a matte sage-green reusable tumbler water bottle with a custom engraved name, standing upright, " + STYLE),
    ("tote", "1:1",
     "a natural canvas tote bag with a small minimalist line-art print, neatly arranged, " + STYLE),
    ("mug", "1:1",
     "a cream ceramic mug with a simple custom monogram print, resting on a small saucer, " + STYLE),
    ("hamper", "1:1",
     "a premium gift hamper box filled with assorted treats, tied with a ribbon, lid open, " + STYLE),
    ("succulent", "1:1",
     "a tiny succulent plant in a small terracotta pot wrapped with ribbon and a mini gift tag, as a party favor, " + STYLE),
    ("notebook", "1:1",
     "a custom hardcover notebook journal with an elastic band and a debossed name, a slim pen beside it, " + STYLE),
    ("atelier", "4:3",
     "close-up of hands carefully wrapping a small gift souvenir with kraft paper and ribbon on a craft workshop table, "
     "artisanal warm atmosphere, terracotta tones, " + STYLE),
    ("ava-1", "1:1",
     "an Indonesian woman in her late twenties, warm cream background, " + PORTRAIT),
    ("ava-2", "1:1",
     "an Indonesian man in his thirties wearing a smart casual shirt, soft neutral background, " + PORTRAIT),
    ("ava-3", "1:1",
     "an Indonesian woman in her early thirties wearing a hijab, warm background, " + PORTRAIT),
]

def gen(job):
    name, ar, prompt = job
    body = json.dumps({"prompt": prompt, "num_images": 1, "output_format": "jpeg", "aspect_ratio": ar}).encode()
    req = urllib.request.Request("https://fal.run/fal-ai/nano-banana-2", data=body,
        headers={"Authorization": f"Key {FAL_KEY}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            data = json.load(r)
        url = data["images"][0]["url"]
        dest = os.path.join(OUT, f"{name}.jpg")
        urllib.request.urlretrieve(url, dest)
        return f"OK   {name}.jpg  ({ar})"
    except Exception as e:
        return f"FAIL {name}: {e}"

with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for res in ex.map(gen, JOBS):
        print(res, flush=True)
