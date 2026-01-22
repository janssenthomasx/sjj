/**
 * Module: module_event
 * Original ID: event
 */

function(e, n) {

    if ("object"  ==  typeof e  &&  e  &&  e.key) {

        var t = {
        },
    r = ["key",
        "success",
        "time",
        "c1",
        "c2",
        "c3"];
    for (var a in e) r.indexOf(a) > -1  &&  (t[a] = e[a]);
    t.success = !1   == =  e.success ? 0 : 1,
    this._lg("event", t, n)
}
}
