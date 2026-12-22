// Curated, independent phone checklists. One key per control or tool, not
// per band, value, ear or preset. Readouts, playback and pairing are excluded.
// "family" marks shared app/series evidence rather than a model-specific guide.
// An empty list means no reliable comparison, never a zero denominator.
import { labels } from "./desktop-settings.js";
import { HID_SPECS } from "../protocol/hid/specs.js";

const profiles = new Map();
function app(name, ...common) {
  return (ids, keys, sources, family = false) => {
    const features = keys ? keys.split(" ") : [];
    const links = [...new Set([sources, ...common].flat())];
    for (const id of ids.split(" ")) {
      if (profiles.has(id)) throw new Error(`Duplicate phone profile for ${id}`);
      if (features.some((key) => !labels[key]) || new Set(features).size !== features.length) {
        throw new Error(`Invalid phone settings for ${id}`);
      }
      profiles.set(id, { name, features, links, family });
    }
  };
}

export function phoneSettings(id) {
  if (!profiles.has(id)) throw new Error(`Review the phone app for ${id} before publishing`);
  return profiles.get(id);
}

const sony = app("Sony | Sound Connect");
sony("xm6", "noise ambient autoAmbient adaptive eq custom dsee quality conversation lock cycle quick assistant side dual wear timer power prompts promptVolume firmware language services le head bgm safe spatial tracking autoPlay cinema", "https://helpguide.sony.net/mdr/2984/v1/en/contents/TP1001856857.html");
sony("xm5", "noise ambient adaptive eq custom dsee quality conversation lock cycle quick assistant dual wear timer power prompts firmware language services safe audio360 autoPlay wake", "https://helpguide.sony.net/mdr/wh1000xm5/v1/en/contents/TP1000534533.html");
sony("xm4", "noise ambient wind adaptive optimizer eq custom dsee quality conversation lock gestures dual wear timer power prompts language firmware", ["https://helpguide.sony.net/mdr/wh1000xm4/v1/en/contents/TP0002752772.html", "https://helpguide.sony.net/mdr/wh1000xm4/v1/en/contents/TP0002752735.html"]);
sony("xm3", "noise ambient adaptive optimizer eq custom dsee quality position surround gestures timer lock prompts language firmware", "https://helpguide.sony.net/mdr/wh1000xm3/v1/en/contents/TP0001703107.html");
sony("xm2", "noise ambient adaptive optimizer eq dsee quality position surround firmware", "https://helpguide.sony.net/mdr/wh1000xm2/v1/en/contents/TP0001515063.html");
sony("ultwear", "noise ambient adaptive eq custom dsee quality lock cycle quick assistant side dual wear timer power prompts promptVolume language services safe audio360 spatial tracking firmware", "https://helpguide.sony.net/mdr/2981/v1/en/contents/TP1001293788.html");
sony("ch720n", "noise ambient adaptive eq custom dsee quality cycle assistant dual timer power prompts language audio360 firmware", "https://helpguide.sony.net/mdr/2966/v1/en/contents/TP1000776844.html");
sony("xb910n", "noise ambient adaptive eq custom dsee quality lock cycle assistant dual timer power prompts language firmware", "https://helpguide.sony.net/mdr/whxb910n/v1/en/contents/TP1000442829.html");
sony("wfxm5", "noise ambient adaptive eq custom dsee quality conversation gestures cycle quick assistant side dual wear timer power prompts promptVolume language services le head fit safe audio360 autoPlay firmware", "https://helpguide.sony.net/mdr/2963/v1/en/contents/TP1000781980.html");
sony("wfxm6", "noise ambient conversation eq custom dsee quality audio360 spatial tracking assistant gestures quick head wear timer side prompts language firmware", ["https://helpguide.sony.net/mdr/2985/v1/en/contents/F002_Using_the_Sound_Connect_app.html", "https://helpguide.sony.net/mdr/2985/v1/en/contents/F045_Speaking_with_someone_in_front_of_you.html"]);
sony("wfxm4", "noise ambient wind adaptive eq custom dsee quality conversation gestures cycle dual wear timer power prompts language fit wake firmware", "https://helpguide.sony.net/mdr/wf1000xm4/v1/en/contents/TP1000241109.html");
sony("wfxm3", "noise ambient adaptive eq custom dsee quality gestures wear timer power prompts language firmware", "https://helpguide.sony.net/mdr/wf1000xm3/v1/en/contents/TP0002289900.html");
sony("linkbudss", "noise ambient adaptive eq custom dsee quality conversation gestures cycle quick assistant dual wear timer power prompts language services le fit safe audio360 autoPlay firmware", "https://helpguide.sony.net/mdr/linkbudss/v1/en/contents/TP1000539670.html");
sony("linkbuds", "eq custom dsee quality conversation gestures quick dual wear timer power prompts language wide services adaptiveVolume firmware", "https://helpguide.sony.net/mdr/linkbuds/v1/en/contents/TP1000447718.html");
sony("linkbudsfit", "noise ambient autoAmbient adaptive eq custom dsee quality conversation gestures cycle quick assistant dual wear timer power prompts promptVolume language services le head wide fit safe audio360 autoPlay bgm firmware", "https://helpguide.sony.net/mdr/2975/v1/en/contents/TP1001612402.html");
sony("linkbudsopen", "eq custom dsee quality conversation gestures quick assistant dual wear timer power prompts promptVolume language services le head wide safe autoPlay bgm adaptiveVolume firmware", "https://helpguide.sony.net/mdr/2964/v1/en/contents/TP1001298893.html");
sony("wfc700n", "noise ambient adaptive eq custom dsee quality gestures cycle dual timer power prompts language audio360 firmware", "https://helpguide.sony.net/mdr/2968/v1/en/contents/TP1000781980.html");
sony("wfc710n", "noise ambient eq custom dsee quality gestures cycle quick dual wear timer power prompts promptVolume language services firmware", "https://helpguide.sony.net/mdr/2986/v1/en/print.html");
sony("wfc510", "noise ambient eq custom dsee quality gestures quick dual power prompts promptVolume language services audio360 firmware", "https://helpguide.sony.net/mdr/2982/v1/en/contents/TP1001612402.html");
sony("wfc500", "eq custom dsee quality power prompts language firmware", "https://helpguide.sony.net/mdr/wfc500/v1/en/contents/TP1000447718.html");

const sc = app("soundcore", "https://service.soundcore.com/eu/article-description/How-to-Upgrade-Firmware-via-soundcore-App");
sc("liberty", "noise strength voice wind eq custom hd spatial latency gestures cycle lock touchTone wear timer limit hearid dual fit firmware", ["https://www.soundcore.com/products/liberty-4-nc-a3947z11", "https://www.soundguys.com/anker-soundcore-liberty-4-nc-review-100100/", "https://manuals.plus/soundcore/liberty-4-nc-wireless-noise-cancelling-earbuds-manual.pdf#page=4"]);
sc("liberty4", "noise wind eq custom hd cycle timer spatial gestures hearid dual health firmware", ["https://www.soundcore.com/products/liberty-4-a3953z21", "https://service.soundcore.com/article-description/Get-Started-with-Liberty-4"]);
sc("lifeq30", "noise strength eq custom firmware", "https://ru.soundcore.com/upload/iblock/e1c/3zx1fqjjfy8w8bnni5qwbs92dqadubv6/A3028_INT%20manual.pdf#page=8");
sc("p20i", "eq latency gestures", "https://www.soundcore.com/products/p20i");
sc("q20i", "noise eq custom", "https://www.soundcore.com/products/q20i-a3004z31");
sc("lifeq35", "noise strength eq custom hd wear sounds firmware", ["https://www.soundcore.com/products/a3027012", "https://service.soundcore.com/article-description/What-if-Soundcore-Life-Q35-has-the-Wearing-Detection-issue"]);
sc("liberty4pro", "noise strength eq custom gestures hearid spatial fit firmware", ["https://www.soundcore.com/products/a3954-liberty-4-pro-tws-earbuds", "https://service.soundcore.com/article-description/How-to-Wear-soundcore-Liberty-4-Pro-Correctly"]);
sc("liberty3pro", "noise eq custom gestures hearid hd firmware", ["https://service.soundcore.com/article-description/Touch-controls-for-Liberty-3-Pro", "https://ru.soundcore.com/upload/iblock/bd2/ktb1bbg41grzwcpke68ewremkj4iq78v/A3952_Manual_INT_WEB_20211025.pdf#page=11"]);
sc("spaceone", "noise strength eq custom hearid wear hd firmware", ["https://www.soundcore.com/products/space-one-a3035011", "https://service.soundcore.com/article-description/soundcore-Space-One-Headphones-FAQ"]);
sc("spaceonepro", "noise strength eq custom hd firmware", ["https://service.soundcore.com/au/article-description/Tips-for-Optimizing-Sound-Quality-and-Noise-Cancellation-of-Space-One-Pro", "https://service.soundcore.com/article-description/soundcore-Space-One-Pro-Headphones-FAQ"]);
sc("spaceq45", "noise strength eq custom hd limit wind gestures dual prompts firmware", ["https://service.soundcore.com/article-description/soundcore-Space-Q45-Headphones-FAQ", "https://www.soundcore.com/eu/products/space-q45-a3040011"]);

const galaxy = app("Galaxy Wearable / Galaxy settings", "https://www.samsung.com/us/support/answer/ANS10007054/", "https://www.samsung.com/us/support/answer/ANS10001321/");
galaxy("galaxybuds", "noise ambient voice eq lock gestures notifications find firmware", "https://www.samsung.com/us/support/troubleshoot/TSG10007375/", true);
galaxy("galaxybudsplus", "noise ambient loud eq lock gestures side latency edge notifications find firmware", "https://www.samsung.com/us/support/troubleshoot/TSG10007404/", true);
galaxy("galaxybudslive", "noise eq balance latency lock gestures switch notifications find firmware", "https://www.samsung.com/us/support/troubleshoot/TSG10007404/", true);
galaxy("galaxybudspro", "noise strength one ambient conversation eq balance side lock gestures edge cycle switch spatial notifications find firmware", "https://www.samsung.com/us/support/troubleshoot/TSG10007404/", true);
galaxy("galaxybuds2", "noise one ambient eq balance side latency lock gestures edge cycle switch spatial notifications fit find firmware", "https://www.samsung.com/us/support/troubleshoot/TSG10007404/", true);
galaxy("galaxybuds2pro", "noise one ambient loud conversation eq balance side latency lock gestures edge cycle switch spatial tracking notifications fit find firmware", "https://www.samsung.com/us/support/answer/ANS10003671/", true);
galaxy("galaxybudsfe", "noise ambient eq balance lock gestures cycle switch notifications fit find firmware", "https://www.samsung.com/us/support/answer/ANS10001322/", true);
galaxy("galaxybuds3", "noise eq custom balance lock gestures spatial tracking commands notifications find firmware", "https://www.samsung.com/us/support/answer/ANS10004610/", true);
galaxy("galaxybuds3pro", "noise ambient conversation eq custom balance lock gestures spatial tracking commands siren notifications fit find firmware", ["https://www.samsung.com/us/support/answer/ANS10004610/", "https://www.samsung.com/us/support/answer/ANS10003394/"], true);
galaxy("galaxybuds4pro", "noise strength ambient conversation siren eq custom gestures lock switch find", "https://downloadcenter.samsung.com/content/UM/202603/20260311043809413/WEA_R540_R640_EN_UG_YLA_022626_FINAL.pdf", true);
galaxy("galaxybuds4", "noise eq custom gestures lock find", "https://downloadcenter.samsung.com/content/UM/202603/20260311043809413/WEA_R540_R640_EN_UG_YLA_022626_FINAL.pdf", true);
galaxy("galaxybuds3fe galaxybudscore", "noise eq gestures find", "https://www.samsung.com/us/support/answer/ANS10001318/", true);

const jbl = app("JBL Headphones", "https://apps.apple.com/us/app/jbl-headphones/id1053136947");
jbl("tourone-m3", "noise strength gestures conversation eq custom spatial personifi side balance timer prompts firmware", "https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw5f65bce5/pdfs/LS_JBL_Tour%20ONE%20M3_QSG_Multilingual.pdf#page=13");
jbl("tune-780nc tune-785nc tune-680nc", "noise side spatial gestures cycle eq custom video prompts timer firmware", "https://no.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwce30ca13/pdfs/LS_JBL_Tune_780NC_QSG_Multilingual.pdf#page=9", true);
jbl("tune-730bt tune-735bt tune-530bt tune-535bt tune-520bt2", "side eq custom gestures video prompts timer firmware", "https://www.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw48466a28/pdfs/LS_JBL_Tune_530BT_QSG_Multilingual.pdf#page=8", true);
jbl("live-780nc live-680nc", "noise side spatial balance gestures eq custom personifi timer prompts firmware", "https://www.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw71e4438c/pdfs/JBL_Live_780NC_Specsheet_EN.pdf#page=2", true);
jbl("tune-770nc tune-670nc", "noise ambient side eq custom video assistant prompts timer limit firmware", "https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw325cde0c/pdfs/JBL_TUNE%20770NC_QSG_Multilingual.pdf#page=9", true);
jbl("live-beam-4 live-buds-4 live-flex-4", "noise strength side spatial gestures eq custom case timer firmware", "https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw233b6602/pdfs/LS_JBL_Live_Beam_4_QSG_Multilingual.pdf#page=17", true);
jbl("tune-beam-3 tune-buds-3 tune-flex-3", "noise ambient side spatial gestures eq custom personifi prompts sounds firmware", "https://fi.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw5583988e/pdfs/JBL_TUNE_BUDS_3_EN.pdf#page=2", true);
jbl("tune-buds-2 tune-flex-2", "noise strength ambient gestures personifi fit find sounds", "https://www.jbl.com/TUNE-BUDS-2.html", true);
jbl("wave-beam-3 wave-buds-3 wave-flex-3 vibe-beam-3 vibe-buds-3 vibe-flex-3", "noise gestures sensitivity eq custom prompts promptVolume style firmware", ["https://support.jbl.com/us/en/howto/expanded-customization-in-jbl-headphones-app-mw3ulvc42ps-us/000055687.html", "https://global.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwb387afce/pdfs/JBL_WAVE%20BUDS%203_QSG_Multilingual.pdf#page=12", "https://support.jbl.com/us/en/howto/jbl-headphones-app-software-update-release-notes-us/000043762.html"], true);
jbl("tour-pro-3", "noise strength wear gestures eq custom case spatial personifi timer firmware", "https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw67bbe66b/pdfs/LS_JBL_Tour%20Pro%203_QSG_Multilingual.pdf#page=19");
jbl("tourone-m2", "noise strength gestures eq custom spatial personifi firmware", "https://www.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw9b2a4a97/pdfs/JBL_TOUR%20One%20M2_QSG%20Multilingual.pdf#page=12");
jbl("live-770nc live-670nc", "noise gestures eq custom spatial personifi firmware", "https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwc663f1a1/pdfs/JBL_LIVE%20770NC_QSG_Multilingual.pdf#page=10", true);
jbl("tune-720bt tune-520bt", "eq custom prompts side firmware", "https://no.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwefbca6b3/pdfs/JBL_Tune%20520BT_QSG.pdf#page=1", true);
jbl("live-buds-3 live-beam-3 live-flex-3", "noise gestures eq custom case spatial firmware", "https://be.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw814fe45c/pdfs/JBL_Live%20Beam%203_QSG.pdf#page=16", true);
// No confirmed companion support in the app listings. Don't borrow a sibling's score.
jbl("tune-760nc", "", ["https://support.jbl.com/howto/my-jbl-headphones-app-2-us/000016936.html", "https://www.rtings.com/headphones/reviews/jbl/tune-760nc-wireless"]);
jbl("tune-510bt", "", ["https://support.jbl.com/howto/my-jbl-headphones-app-2-us/000016936.html", "https://www.bestbuy.com/site/questions/jbl-tune-510bt-wireless-on-ear-headphones-black/6501224/question/f93b9c94-268d-3602-85b8-370df571a9dc"]);

const bw = app("Bowers & Wilkins Music");
bw("px7s2 px7s2e", "noise tone wear action connections name firmware", "https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dwc05d2720/downloads/px7-s2-manual.pdf#page=4", true);
bw("px8", "noise tone wear action connections name firmware", "https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dw39d7a44c/downloads/px8_manual_19122022.pdf#page=4");
bw("px7s3", "noise custom wear action connections name firmware", ["https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_apac_shared/default/dwfc6e7402/downloads/B%26W-Px7S3-manual%28UK%29.pdf#page=5", "https://www.bowerswilkins.com/en/product/over-ear-headphones/px7-s3/FP46612.html"]);
bw("px8s2", "noise custom wear action connections name firmware", "https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dw1e23c3d3/downloads/English-Px8S2_Manual_250903.pdf#page=5");
bw("pi5s2", "noise wear connections name firmware", ["https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dw5b211995/archive-manuals/pi5-s2-owners-manual.pdf#page=6", "https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dw5b211995/archive-manuals/pi5-s2-owners-manual.pdf#page=5"]);
bw("pi7s2", "noise wear connections name firmware", ["https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dwb6d42967/downloads/Pi7-S2_Information-Sheet.pdf#page=2", "https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dw5b211995/archive-manuals/pi5-s2-owners-manual.pdf#page=6"], true);
bw("pi6", "noise tone wear gestures connections name firmware", "https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_apac_shared/default/dw92e3157a/downloads/Pi6-Manual_v3_2025Mar15_withGoogleFastPair.pdf#page=6");
bw("pi8", "noise custom wear gestures connections name firmware", ["https://www.bowerswilkins.com/on/demandware.static/-/Library-Sites-bowers_northamerica_shared/default/dwafc46c87/downloads/Pi8-Online-Manual.pdf#page=6", "https://www.bowerswilkins.com/en/product/wireless-earbuds/pi8/FP44962P.html"]);

const bose = app("Bose Connect", "https://support.bose.com/article/qc35-headphonearn-setting-the-adjustable-active-noise-cancellation-mode---ka08c000001bucxaaa", "https://support.bose.com/article/qc35ii-headphonearn-enabling-or-disabling-auto-off-mode---ka08c000001buaxaaa");
bose("qc35", "noise side prompts language timer name connections firmware", "https://support.bose.com/article/qc35-headphonearn-software-and-firmware-versions---ka08c000001bufsaaa", true);
bose("qc35ii", "noise side prompts language timer name connections action firmware", "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc35_ii/PDF/795754_og_quietcomfort-35-ii_nc_ml.pdf#page=21", true);
bose("qc45", "noise tone side timer dual", ["https://support.bose.com/article/qc45-headphonearn-setting-the-adjustable-active-noise-cancellation-mode---ka08c000001bucxaaa", "https://support.bose.com/article/qc45-headphonearn-enabling-or-disabling-auto-off-mode---ka08c000001buaxaaa"]);
app("Bose")("qcheadphones", "noise tone action", "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/pressroom/2023/bose-announces-new-quietcomfort-ultra-headphones-and-earbuds/Bose%20QuietComfort%20Headphones%20Release_FINAL_enUK.pdf", true);
app("Bose")("qcultra", "noise spatial tone side dual action", ["https://support.bose.com/article/quietcomfort-ultra-headphones-using-modes", "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/headphones/QCUH-HEADPHONEARN/pdf/884885_OG_QCUH-HEADPHONEARN_en.pdf"]);
app("Bose")("nc700", "noise favorites custom side assistant prompts language timer connections firmware", ["https://support.bose.com/article/nc700-headphonearn-setting-the-adjustable-active-noise-cancellation-mode---ka08c000001bucxaaa", "https://support.bose.com/article/nc700-headphonearn-adjusting-the-tone-controls-on-your-product---ka08c000001pxamaae", "https://support.bose.com/article/nc700-headphonearn-changing-the-voice-prompt-language---ka08c000001buhoaaq"], true);

const pixel = app("Google Pixel Buds / Pixel settings", "https://support.google.com/googlepixelbuds/answer/7560934", "https://support.google.com/googlepixelbuds/answer/15437308");
const pro = "noise conversation custom volumeEq balance mono lock gestures cycle wear dual switch spatial tracking fit find name firmware";
pixel("pixelbudspro", pro, "https://support.google.com/googlepixelbuds/answer/7685360");
pixel("pixelbudspro2", pro + " case sharing le head bedtime", "https://support.google.com/googlepixelbuds/answer/7685360");

const nothing = app("Nothing X");
nothing("nothingear1", "noise strength wear gestures eq find firmware", "https://support.nothing.tech/hc/en-us/articles/7455071277969-What-can-I-do-with-the-Nothing-X-app");
nothing("nothingear2", "noise strength wear gestures eq custom advanced latency personal dual find firmware", ["https://support.nothing.tech/hc/en-us/articles/13597608399377-Does-Ear-2-support-Dual-Connection", "https://support.nothing.tech/hc/en-us/sections/13561710833041-Product-Feature"]);
nothing("nothingear2024", "noise strength wear gestures eq custom advanced bass latency personal dual find firmware", ["https://support.nothing.tech/hc/en-us/articles/23726280844561-How-do-I-use-the-Advanced-Equaliser", "https://support.nothing.tech/hc/en-us/articles/23726191204113-Does-Nothing-Ear-support-Dual-Connection"]);
nothing("nothingear3", "noise eq custom advanced bass latency dual", "https://us.nothing.tech/products/ear-3");
nothing("nothingear3a", "noise", "https://us.nothing.tech/products/ear-3a");
nothing("nothingeara", "noise strength wear gestures eq custom bass latency dual find firmware", "https://checkout-us.nothing.tech/products/ear-a");
nothing("nothingstick", "wear gestures eq custom find firmware", ["https://support.nothing.tech/hc/en-us/articles/10095588065937-What-can-I-do-on-the-NOTHING-X-app", "https://support.nothing.tech/hc/en-us/articles/10095624008209-How-do-I-adjust-the-EQ"]);
nothing("nothingopen", "wear eq advanced bass gestures latency dual find firmware", ["https://support.nothing.tech/hc/en-us/articles/28228824088465-Does-Ear-open-support-Dual-Connection", "https://checkout-my.nothing.tech/products/ear-open"]);
nothing("cmfbuds", "noise eq custom bass gestures latency dual find firmware", "https://support.nothing.tech/hc/en-us/articles/26184788244113-How-many-equalizer-settings-do-the-Buds-have", true);
nothing("cmfbudspro", "noise strength eq custom bass gestures latency find firmware", "https://support.cmf.tech/hc/en-us/articles/18398912312721-How-do-I-use-gestures-to-control-functions", true);
nothing("cmfbudspro2", "noise strength wear eq custom bass spatial latency gestures dial dual find firmware", ["https://support.nothing.tech/hc/en-us/articles/26468709626385-How-Many-Equalizers-Does-the-CMF-Buds-Pro-2-Have", "https://checkout-eu.nothing.tech/pages/cmf-buds-pro-2"]);
nothing("cmfbuds2", "noise strength wear eq custom bass spatial latency gestures dual find firmware", "https://intl.nothing.tech/products/cmf-buds-2");
nothing("cmfbuds2plus", "noise strength wear eq custom bass spatial latency gestures dual personal find firmware", "https://checkout.nothing.tech/products/cmf-buds-2-plus");
nothing("cmfbuds2a", "noise eq custom bass latency gestures dual find firmware", ["https://nothing.tech/products/cmf-buds-2a", "https://support.nothing.tech/hc/en-us/articles/34007644198161-Does-CMF-Buds-2a-support-dual-connection", "https://support.nothing.tech/hc/en-us/articles/34007632061073-How-many-equalisers-does-CMF-Buds-2a-have"]);

const hw = app("HUAWEI AI Life / Audio Connect", "https://consumer.huawei.com/levant/support/content/en-gb15828842/", "https://consumer.huawei.com/lk/support/content/en-us15800826/");
const multi = "https://consumer.huawei.com/ie/support/content/en-gb15761730/";
const spatial = "https://consumer.huawei.com/en/support/content/en-us15902980/";
const tap = "https://consumer.huawei.com/en/support/content/en-us15965352/";
hw("huawei-pro", "noise strength voice wear gestures cycle dual firmware", multi, true);
hw("huawei-pro2", "noise strength eq wear quality gestures cycle dual spatial tracking firmware", [multi, spatial], true);
hw("huawei-pro3 huawei-pro4", "noise strength voice eq custom wear quality gestures cycle latency dual spatial tracking firmware", ["https://consumer.huawei.com/ca/support/content/en-us15972603/", "https://consumer.huawei.com/cn/support/content/zh-cn16026147/", multi, spatial], true);
hw("huawei-freebuds4i", "noise wear gestures cycle firmware", "https://consumer.huawei.com/levant/support/content/en-gb15828842/", true);
hw("huawei-freebuds5i huawei-freebuds6i", "noise strength wear gestures cycle quality latency eq dual firmware", [tap, multi], true);
hw("huawei-freebuds5", "noise gestures dual spatial firmware", [tap, multi, "https://consumer.huawei.com/sa-en/support/content/en-us15943546/"], true);
hw("huawei-freebuds6 huawei-freebuds7", "noise strength wear quality gestures dual spatial tracking firmware", [tap, multi, spatial], true);
hw("huawei-freebudsse2", "eq gestures latency firmware", tap, true);
hw("huawei-freeclip huawei-freeclip2", "eq wear gestures quality latency dual spatial tracking firmware", [multi, spatial], true);
hw("huawei-freebudsstudio", "noise strength wear dual firmware", multi, true);

const mi = app("Xiaomi Earbuds");
app("MIUI Bluetooth settings")("redmi-buds-3-pro", "noise strength", "https://www.mi.com/global/support/faq/details/KA-07675/");
mi("redmi-buds-5-pro", "noise strength eq custom gestures dual firmware", "https://www.mi.com/global/product/redmi-buds-5-pro/");
mi("redmi-buds-6-pro", "noise strength eq custom gestures dual firmware", "https://www.mi.com/global/support/faq/details/KA-516443/");
mi("redmi-buds-6", "noise eq gestures wear dual spatial answer find firmware", "https://www.mi.com/global/support/faq/details/KA-511275/");
mi("redmi-buds-6-lite", "noise eq custom gestures firmware", "https://www.mi.com/global/support/faq/details/KA-243017/");
mi("redmi-buds-6-active", "eq gestures firmware", "https://www.mi.com/africa-en/product/redmi-buds-6-active/");
mi("redmi-buds-8-active", "eq gestures firmware", "https://www.mi.com/global/product/redmi-buds-8-active/");
mi("redmi-buds-8-lite", "noise eq gestures firmware", "https://www.mi.com/my/support/faq/details/KA-649332/");
mi("redmi-buds-4-active", "latency firmware", "https://www.mi.com/us/product/redmi-buds-4-active/");
mi("xiaomi-buds-3t-pro", "noise strength gestures spatial firmware", "https://www.mi.com/ae-en/product/xiaomi-buds-3t-pro/");
mi("xiaomi-buds-4-pro", "noise strength gestures dual spatial firmware", "https://www.mi.com/global/support/faq/details/KA-12729/");
mi("xiaomi-buds-5-pro", "noise gestures wear eq dual spatial answer find firmware", "https://www.mi.com/global/support/faq/details/KA-539460/");

const realme = app("realme Link", "https://www.realme.com/in/support/kw/doc/2051719", "https://www.realme.com/in/support/kw/doc/2055381");
const buttons = "https://www.realme.com/in/support/kw/doc/2051709";
realme("realme-air7 realme-air7-pro", "noise strength eq custom spatial hd latency gestures wear dual wind firmware", ["https://www.scarbir.com/tws/realme-buds-air-7-review", buttons], true);
realme("realme-air8", "noise strength eq spatial hd latency gestures wear firmware", "https://www.digit.in/reviews/headphones/realme-buds-air-8-review.html");
realme("realme-air6 realme-air6-pro", "noise strength eq custom bass hd latency gestures dual fit sounds firmware", "https://beebom.com/realme-buds-air-6-review/", true);
realme("realme-air5-pro", "noise strength eq spatial hd latency gestures dual firmware", "https://www.realme.com/in/realme-buds-air-5-pro", true);
realme("realme-t500-pro", "noise strength eq hd latency gestures dual firmware", ["https://www.realme.com/my/realme-buds-t500-pro-harry-potter-edition", "https://www.gadgetbytenepal.com/realme-buds-t500-pro-review/"], true);
realme("realme-t200", "noise eq custom hd spatial latency gestures dual sounds firmware", "https://www.gsmarena.com/realme_buds_t200_review-news-68981.php");
realme("realme-t300", "noise eq spatial latency gestures firmware", "https://www.realme.com/ru/newsroom/tws", true);
realme("realme-t100", "eq volume latency gestures firmware", "https://www.gadgetpilipinas.net/2024/06/realme-buds-t110-review/", true);
realme("realme-wireless5", "noise strength eq spatial bass latency gestures dual firmware", [buttons, "https://m.media-amazon.com/images/I/81T2WcgkN5L.pdf#page=1"], true);
realme("realme-wireless3", "noise eq spatial bass latency gestures firmware", "https://c.realme.com/in/post-details/1708889902613008384", true);
app("HeyMelody / OnePlus settings")("oneplus-buds4", "noise strength eq custom spatial bass hd latency gestures cycle wear dual golden fit firmware", ["https://www.oneplus.com/bd/oneplus-buds-4", "https://www.gadgets360.com/audio/reviews/oneplus-buds-4-review-8963667", "https://www.gsmarena.com/oneplus_buds_4_review-news-68528.php"]);

const airpods = app("iPhone / iPad AirPods settings", "https://support.apple.com/en-us/108764");
const listening = "https://support.apple.com/en-us/108918";
airpods("airpodspro3 airpodspro2 airpods5 airpods4anc", "noise cycle gestures wear custom name", listening, true);
airpods("airpods4", "wear custom name", "https://support.apple.com/en-us/108764", true);
airpods("airpodsmax", "noise wear name", listening, true);

const sennheiser = app("Smart Control Plus", "https://apps.apple.com/us/app/smart-control-plus/id6448098057");
sennheiser("momentum4", "noise ambient eq custom firmware", "https://apps.apple.com/us/app/smart-control-plus/id6448098057", true);
sennheiser("momentumtw4", "noise ambient eq custom fit find firmware", "https://apps.apple.com/us/app/smart-control-plus/id6448098057", true);

const earfun = app("EarFun Audio", "https://apps.apple.com/us/app/earfun-audio/id1612795156");
earfun("earfun-airpro4", "eq custom hd find firmware", "https://www.notebookcheck.net/EarFun-Air-Pro-4-wireless-earbuds-review-Solid-sound-ANC-and-some-quirks-on-a-budget.1185965.0.html", true);
earfun("earfun-freepro3 earfun-airs", "eq firmware", "https://apps.apple.com/us/app/earfun-audio/id1612795156", true);

// USB gaming headsets are set up with the makers' PC software, not a phone app: no phone comparison.
app("No phone app comparison")(Object.keys(HID_SPECS).join(" "), null, "https://github.com/Sapd/HeadsetControl");
