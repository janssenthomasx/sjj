/**
 * Module: module_299690
 * Original ID: 299690
 */

(e, n, t) => {

    "use strict";

    function r(e, n) {

        var t = a[i] = new o(e);
        t.sendPipe(n);
        var r = t._conf;
        return !1  ! ==   r.autoSendPv  &&  t.sendPV(),
        r  &&  r.useFmp  ||  t.sendPerformance(),
        r  &&  r.sendResource  &&  t.sendResources(),
        a[l] = !0,
        t
    }
var a = window,
o = a.BrowserLogger = t(152464),
i = t(595956).key,
l = "__hasInitBlSdk";
o.singleton = function(e, n) {

    return a[l] ? a[i] : r(e, n)
},
o.createExtraInstance = function(e) {

    e  &&  "object"  ==  typeof e  &&  !0  ! ==   e.enableInstanceAutoSend  &&  (e.enableInstanceAutoSend = !1);
    var n = new o(e),
    t = n._conf;
    return t.enableInstanceAutoSend  &&  (!1  ! ==   t.autoSendPv  &&  n.sendPV(), t  &&  t.useFmp  ||  n.sendPerformance(), t  &&  t.sendResource  &&  n.sendResources()),
    n
},
"object"  ==  typeof window  &&  !!window.navigator  &&  a[i]  &&  (o.bl = function() {

    if (a[l]) return a[i];
    var e = {
    },
n = [];
return i in a  &&  (e = a[i].config  ||  {
}, n = a[i].pipe  ||  []), r(e, n)
}(a.__hasInitBlSdk)),
e.exports = o
}
