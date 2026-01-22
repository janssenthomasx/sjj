/**
 * Module: module_675166
 * Original ID: 675166
 */

(e, n, t) => {

    var r = t(595956);
    e.exports = function(e, n) {

        "object"  ==  typeof e  &&  (e = r.serialize(e));
        var t = n + e;
        window  &&  window.navigator  &&  "function"  ==  typeof window.navigator.sendBeacon ? window.navigator.sendBeacon(t, "&post_res=") : r.warn("[arms] navigator.sendBeacon not surported")
    }
}
