/**
 * Module: module_706
 * Original ID: 706
 */

(e, n, t) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.SecurityUtil = void 0;
var o = t(904),
i = function() {

    function e() {
    }
return e.escapeHtml = function(e) {

    return e.replace(/&/g, "&amp;
    ").replace(/"/g, "&quot;
    ").replace(/'/g, "&#39;
    ").replace(/</g, "&lt;
    ").replace(/>/g, "&gt;
    ")
}, e.getSafeURL = function(n, t) {

return e.urlChecker.getSafeURL(n, t)
}, e.addSingleURLToWhitelist = function(n, t) {

return void 0   == =  t  &&  (t = "matches"), e.urlChecker.addSingleURLToWhitelist(n, t)
}, e.addURLWhitelist = function(n) {

return e.urlChecker.addURLWhitelist(n)
}, e.addProtocolToWhitelist = function(n) {

return e.urlChecker.addProtocolToWhitelist(n)
}, e.urlChecker = new o.URLChecker, e
}();
n.SecurityUtil = i
}
