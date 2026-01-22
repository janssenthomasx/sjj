/**
 * Module: DecorationBarParser
 * Original ID: 262
 * Exports: DecorationBarParser
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DecorationBarParser = void 0;
var r = n(31);
i.parse = function(e) {

    var t;
    if (e.tp   == =  r.DecorationBarType.decorationSimple  ||  e.tp   == =  r.DecorationBarType.decorationChinese)
    (t = new r.DecorationBarChinese([])).deserialize(e);
    else if (e.tp   == =  r.DecorationBarType.decorationChinese2)
    (t = new r.DecorationBarChinese2([])).deserialize(e);
    else if (e.tp   == =  r.DecorationBarType.decorationChinese3)
    (t = new r.DecorationBarChinese3([])).deserialize(e);
    else if (e.tp   == =  r.DecorationBarType.decorationChinese4)
    (t = new r.DecorationBarChinese4([])).deserialize(e);
    else if (e.tp   == =  r.DecorationBarType.decorationPrairie)
    (t = new r.DecorationBarPrairie([])).deserialize(e);
    else if (e.tp   == =  r.DecorationBarType.decorationColonial)
    (t = new r.DecorationBarColonial([])).deserialize(e);
    else if (e.tp   == =  r.DecorationBarType.decorationDiamond)
    (t = new r.DecorationBarDiamond([])).deserialize(e);
    else {

        if (e.tp  ! ==   r.DecorationBarType.decorationSemiArc)
        throw new Error("not support");
        (t = new r.DecorationBarSemiArc([])).deserialize(e)
    }
return t
}
,
n = i;
function i() {
}
t.DecorationBarParser = n
}
