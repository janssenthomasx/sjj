/**
 * Module: module_resource
 * Original ID: resource
 */

function(e, n) {

    if (!e  ||  !r.isPlainObject(e)) return r.warn("[arms] invalid param data: " + e),
    this;
    var t = Object.keys(e),
    a = ["begin",
        "dom",
        "load",
        "res",
        "dl"],
    o = !1;
    for (var i in a)
    if (t.indexOf(a[i]) < 0) {

        o = !0;
        break
    }
if (o) return r.warn("[arms] lack param data: " + e),
this;
var l = {

    begin: e.begin  ||  Date.now(),
    dom: e.dom  ||  "",
    load: e.load  ||  "",
    res: r.isArray(e.res) ? JSON.stringify(e.res) : JSON.stringify([]),
    dl: e.dl  ||  ""
};
return this._lg("res", l, n)
}
