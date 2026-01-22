/**
 * Module: module_EM
 * Original ID: EM
 */

function(e) {

    var i = 12,
    r = new t.Property("fontSize", t.Font.Parse(t.ctx.font).fontSize);
    return r.hasValue()  &&  (i = r.Length.toPixels(e)),
    i
}
