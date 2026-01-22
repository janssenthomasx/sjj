/**
 * Module: module_100
 * Original ID: 100
 */

function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.config = e.pageId = void 0;
var o = n(695),
r = !0,
i = sessionStorage.getItem("tabId")  ||  "",
a = sessionStorage.getItem("pageId")  ||  "";
e.pageId = o.uuid(),
a  ||  (r = !1),
i  ||  (i = o.uuid(), sessionStorage.setItem("tabId", i)),
sessionStorage.setItem("pageId", e.pageId),
e.config = {

    isRefresh: r,
    pageId: e.pageId,
    prePageId: a,
    tabId: i
}
}
