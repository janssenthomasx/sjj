/**
 * Module: module_56161
 * Original ID: 56161
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getArchHoleProfile = t.getValidParams = void 0;
const i = o(30325),
n = o(49608),
r = o(55256),
a = o(41861);

function s(e) {

    return {

        a: e.width,
        b: e.height,
        h: e.archHeight
    }
}

function l(e) {

    const t = i.JsonUtil.parse("versionCode|fileExtension|pm|documentName|new-doc|docUUID|57417727-fd86-4be2-bf59-1be45af234ad|documentType|doc|_ctor_|afa2f1df-d086-4304-aed2-5faf6ef72565|id|sketchPlane|type|pl|data|cord3|objects|0ef58c63-c6ca-402f-8b4d-35269b530cfd|parentId|isAux|geoCurve|ln2|27396d60-dade-44de-b009-65ab79d3ae02|constraintType|hor|gnodeKeys|eleId|gnodeId|lk|coi|end|start|3299b37a-111d-460e-a8d4-f050aec8d33b|p_l_d_signed|dimension|VariableElement|name|a|expression|FLOAT|statement|b|h|2000|chordHeight|#h+>+#a+/+2?+#a/2+:#h|p_on_curve|SlaveExpressionElement|#a+/+2|masterId|dbPropertyName|-#a+/+2|-#b|vtc|ddf9081d-6f6f-4c88-bf90-44972558ddaa|#h+>+#a+/+2?+#a/2+:#h|-#chordHeight|#a+/+2|-#a+/+2|8bb358fe-ae5e-4ed0-a7a2-deb9443193ff|ac2|cord2^0|0|4|0|0|0|1|0|0|0|1|0|5|6|7|8|9|X|Y|10|11|14|19|1A|1B|1C|1D|1E|1F|22|29|2A|2B|2C|2D|2E|5|4|0|0|0|1|0|2W1|6|4|-1E0|0|1|0|0|5P0|7|4|1|1|0|0|8|4|7|1|9|4|6|1|X|4|0|1|0|0|1|Y|4|0|0|1|0|1|10|4|1|0|-1|0|1|11|4|X|1|Y|1|14|4|10|1|X|1|19|4|6|1|1A|4|X|1|1B|4|5|1|1E|4|Y|1|5|1|1F|4|10|1|5|1|1S|1|1T|1|1U|1V|1D|4|10|1|7|1|1C|4|Y|1|7|1|1Y|1E|1Z|1F|22|4|7|1|6|1|-1|23|22|29|4|Y|1|6|1|2A|4|Y|1|2B|4|10|1|2C|4|1|-1|0|0|1|2D|4|2C|1|Y|1|2E|4|2C|1|10|1|0|0|4|0|0|0|1|0|0|0|1|0|5|6|7|8|9|X|Y|10|11|14|19|1A|1B|1C|1D|1E|1F|1I|1J|21|22|24|25|26|27|29|2A|2B|5|4|0|0|0|1|0|2W1|6|4|-1E0|0|1|0|0|5P0|7|4|1|0|0|3I4|8|4|7|1|9|4|6|1|X|4|0|1|0|0|1|Y|4|0|0|1|0|10|4|0|-1|0|11|4|X|1|Y|1|14|4|10|1|X|1|19|4|6|1|1A|4|X|1|1B|4|5|1|1E|4|Y|1|5|1|1F|4|10|1|5|1|1I|4|0|0|1J|4|1I|1|7|1|1S|1|1T|1|1U|1V|1D|4|10|1|7|1|1C|4|Y|1|7|1|1X|1J|1Y|1E|1Z|1F|21|4|1|1|0|-1|22|4|7|1|6|1|-1|23|22|24|4|Y|1|21|1|25|4|10|1|21|1|26|4|1I|1|21|1|27|4|1I|1|5|1|29|4|Y|1|6|1|2A|4|Y|1|2B|4|10|1^-1664.5557230715733|2981.6057968152277|-0.5|0.5|1.0000000000001137|1.5|0.9961837532237391|0.0872807528213659|1.4952307179341797|3.0074904192127967e-18|3.1415926535900205|6.283185307179359^@$0|1R|1|2|3|4|5|6|7|1S|8|@$9|A|B|$B|1T]|C|$D|E|F|@$D|G|F|@@1U|1V|1W]|@1X|1Y|1Z]|@20|21|22]]]]]|H|@$B|23]|$B|24]|$B|25]|$B|26]|$B|27]|$B|28]|$B|29]|$B|2A]|$B|2B]|$B|2C]|$B|2D]|$B|2E]|$B|2F]|$B|2G]|$B|2H]|$B|2I]|$B|2J]|$B|2K]|$B|2L]|$B|2M]|$B|2N]|$B|2O]|$B|2P]|$B|2Q]]]|$9|I|B|$B|2R]|J|$B|2S]|K|-1|L|$D|M|F|@@2T|2U]|@2V|2W]|@2X|2Y]]]]|$9|I|B|$B|2Z]|J|$B|30]|K|-1|L|$D|M|F|@@31|32]|@33|34]|@35|36]]]]|$9|I|B|$B|37]|J|$B|38]|K|-1|L|$D|M|F|@@CT|39]|@3A|3B]|@3C|CU]]]]|$9|N|B|$B|3D]|J|$B|3E]|O|P|Q|@$R|3F|S|3G]]]|$9|N|B|$B|3H]|J|$B|3I]|O|T|Q|@$R|3J|S|3K]]]|$9|I|B|$B|3L]|J|$B|3M]|L|$D|M|F|@@CV|3N]|@3O|3P]|@3Q|3R]]]]|$9|I|B|$B|3S]|J|$B|3T]|L|$D|M|F|@@CW|3U]|@3V|3W]|@3X|3Y]]]]|$9|I|B|$B|3Z]|J|$B|40]|L|$D|M|F|@@CV|41]|@42|43]|@44|45]]]]|$9|N|B|$B|46]|J|$B|47]|O|U|Q|@$R|48|S|49|D|V]|$R|4A|S|4B|D|W]]]|$9|N|B|$B|4C]|J|$B|4D]|O|U|Q|@$R|4E|S|4F|D|V]|$R|4G|S|4H|D|W]]]|$9|N|B|$B|4I]|J|$B|4J]|O|T|Q|@$R|4K|S|4L]]]|$9|N|B|$B|4M]|J|$B|4N]|O|P|Q|@$R|4O|S|4P]]]|$9|N|B|$B|4Q]|J|$B|4R]|O|T|Q|@$R|4S|S|4T]]]|$9|X|B|$B|4U]|J|$B|4V]|O|Y|Q|@$R|4W|S|4X|D|V]|$R|4Y|S|4Z]]|Z|CW]|$9|X|B|$B|50]|J|$B|51]|O|Y|Q|@$R|52|S|53|D|W]|$R|54|S|55]]|Z|CV]|$9|10|B|$B|56]|11|12|13|$D|14|15|57]]|$9|10|B|$B|58]|11|16|13|$D|14|15|59]]|$9|10|B|$B|5A]|11|17|13|$D|14|15|18]]|$9|10|B|$B|5B]|11|19|13|$D|14|15|1A]]|$9|N|B|$B|5C]|J|$B|5D]|O|1B|Q|@$R|5E|S|5F|D|W]|$R|5G|S|5H]]]|$9|N|B|$B|5I]|J|$B|5J]|O|1B|Q|@$R|5K|S|5L|D|V]|$R|5M|S|5N]]]|$9|1C|B|$B|5O]|13|$D|14|15|1D]|1E|$B|5P]|1F|Z]|$9|1C|B|$B|5Q]|13|$D|14|15|1G]|1E|$B|5R]|1F|Z]|$9|X|B|$B|5S]|J|$B|5T]|O|Y|Q|@$R|5U|S|5V|D|V]|$R|5W|S|5X]]|Z|5Y]|$9|1C|B|$B|5Z]|13|$D|14|15|1H]|1E|$B|60]|1F|Z]|$9|N|B|$B|61]|J|$B|62]|O|1B|Q|@$R|63|S|64|D|W]|$R|65|S|66]]]|$9|N|B|$B|67]|J|$B|68]|O|1I|Q|@$R|69|S|6A]]]|$9|N|B|$B|6B]|J|$B|6C]|O|1I|Q|@$R|6D|S|6E]]]|$9|I|B|$B|6F]|J|$B|6G]|L|$D|M|F|@@CW|6H]|@6I|6J]|@6K|6L]]]]|$9|N|B|$B|6M]|J|$B|6N]|O|U|Q|@$R|6O|S|6P|D|W]|$R|6Q|S|6R|D|V]]]|$9|N|B|$B|6S]|J|$B|6T]|O|U|Q|@$R|6U|S|6V|D|V]|$R|6W|S|6X|D|W]]]]]|$0|6Y|1|2|3|4|5|1J|7|6Z|8|@$9|A|B|$B|70]|C|$D|E|F|@$D|G|F|@@71|72|73]|@74|75|76]|@77|78|79]]]]]|H|@$B|7A]|$B|7B]|$B|7C]|$B|7D]|$B|7E]|$B|7F]|$B|7G]|$B|7H]|$B|7I]|$B|7J]|$B|7K]|$B|7L]|$B|7M]|$B|7N]|$B|7O]|$B|7P]|$B|7Q]|$B|7R]|$B|7S]|$B|7T]|$B|7U]|$B|7V]|$B|7W]|$B|7X]|$B|7Y]|$B|7Z]|$B|80]|$B|81]]]|$9|I|B|$B|82]|J|$B|83]|K|-1|L|$D|M|F|@@84|85]|@86|87]|@88|89]]]]|$9|I|B|$B|8A]|J|$B|8B]|K|-1|L|$D|M|F|@@8C|8D]|@8E|8F]|@8G|8H]]]]|$9|I|B|$B|8I]|J|$B|8J]|K|-1|L|$D|M|F|@@CT|CX]|@8K|8L]|@8M|8N]]]]|$9|N|B|$B|8O]|J|$B|8P]|O|P|Q|@$R|8Q|S|8R]]]|$9|N|B|$B|8S]|J|$B|8T]|O|T|Q|@$R|8U|S|8V]]]|$9|I|B|$B|8W]|J|$B|8X]|L|$D|M|F|@@CV|8Y]|@8Z|90]|@91|92]]]]|$9|I|B|$B|93]|J|$B|94]|L|$D|M|F|@@CW|95]|@96|97]|@98|CX]]]]|$9|I|B|$B|99]|J|$B|9A]|L|$D|M|F|@@CV|CX]|@9B|9C]|@9D|CX]]]]|$9|N|B|$B|9E]|J|$B|9F]|O|U|Q|@$R|9G|S|9H|D|V]|$R|9I|S|9J|D|W]]]|$9|N|B|$B|9K]|J|$B|9L]|O|U|Q|@$R|9M|S|9N|D|V]|$R|9O|S|9P|D|W]]]|$9|N|B|$B|9Q]|J|$B|9R]|O|T|Q|@$R|9S|S|9T]]]|$9|N|B|$B|9U]|J|$B|9V]|O|P|Q|@$R|9W|S|9X]]]|$9|N|B|$B|9Y]|J|$B|9Z]|O|T|Q|@$R|A0|S|A1]]]|$9|X|B|$B|A2]|J|$B|A3]|O|Y|Q|@$R|A4|S|A5|D|V]|$R|A6|S|A7]]|Z|CW]|$9|X|B|$B|A8]|J|$B|A9]|O|Y|Q|@$R|AA|S|AB|D|W]|$R|AC|S|AD]]|Z|CV]|$9|I|B|$B|AE]|J|$B|AF]|K|-1|L|$D|M|F|@@AG|CY]|@CZ|D0]|@AH|D1]]]]|$9|X|B|$B|AI]|J|$B|AJ]|O|Y|Q|@$R|AK|S|AL|D|W]|$R|AM|S|AN]]|Z|CV]|$9|10|B|$B|AO]|11|12|13|$D|14|15|AP]]|$9|10|B|$B|AQ]|11|16|13|$D|14|15|AR]]|$9|10|B|$B|AS]|11|17|13|$D|14|15|CW]]|$9|10|B|$B|AT]|11|19|13|$D|14|15|1K]]|$9|N|B|$B|AU]|J|$B|AV]|O|1B|Q|@$R|AW|S|AX|D|W]|$R|AY|S|AZ]]]|$9|N|B|$B|B0]|J|$B|B1]|O|1B|Q|@$R|B2|S|B3|D|V]|$R|B4|S|B5]]]|$9|1C|B|$B|B6]|13|$D|14|15|1L]|1E|$B|B7]|1F|Z]|$9|1C|B|$B|B8]|13|$D|14|15|1M]|1E|$B|B9]|1F|Z]|$9|1C|B|$B|BA]|13|$D|14|15|1N]|1E|$B|BB]|1F|Z]|$9|1O|B|$B|BC]|J|$B|BD]|L|$D|1P|F|@CW|CW|$D|1Q|F|@@D2|BE]|@BF|BG]]]|BH|@D3|D4]]]]|$9|X|B|$B|BI]|J|$B|BJ]|O|Y|Q|@$R|BK|S|BL|D|V]|$R|BM|S|BN]]|Z|BO]|$9|1C|B|$B|BP]|13|$D|14|15|1H]|1E|$B|BQ]|1F|Z]|$9|N|B|$B|BR]|J|$B|BS]|O|U|Q|@$R|BT|S|BU|D|V]|$R|BV|S|BW|D|V]]]|$9|N|B|$B|BX]|J|$B|BY]|O|U|Q|@$R|BZ|S|C0|D|W]|$R|C1|S|C2|D|W]]]|$9|N|B|$B|C3]|J|$B|C4]|O|1B|Q|@$R|C5|S|C6|D|W]|$R|C7|S|C8]]]|$9|N|B|$B|C9]|J|$B|CA]|O|1B|Q|@$R|CB|S|CC|D|W]|$R|CD|S|CE]]]|$9|N|B|$B|CF]|J|$B|CG]|O|1B|Q|@$R|CH|S|CI|D|W]|$R|CJ|S|CK]]]|$9|N|B|$B|CL]|J|$B|CM]|O|1I|Q|@$R|CN|S|CO]]]|$9|N|B|$B|CP]|J|$B|CQ]|O|1I|Q|@$R|CR|S|CS]]]]]]");
return e ? JSON.stringify(t[1]) : JSON.stringify(t[0])
}
t.getValidParams = function (e) {

    const t = s(e),
    o = !r.MathUtil.isNearlyZero(t.h),
    i = l(o),
    c = Object.assign({
    }, t);
if (o) {

    const e = n.profileFamily.calculateVariables(i, t);
    "number"  ==  typeof e.chordHeight.value ? c.h = Math.floor(1e3 * e.chordHeight.value) / 1e3 : a.Logger.console.error("模板错误?")
}
return {

    width: c.a,
    height: c.b,
    archHeight: c.h
}
},
t.getArchHoleProfile = function (e) {

    const t = l(!r.MathUtil.isNearlyZero(e.archHeight)),
    o = n.profileFamily.getPolygons(t, Object.assign({
    }, s(e)));
return o  &&  o[0] ? o[0].getAllCurves() : []
}
}
