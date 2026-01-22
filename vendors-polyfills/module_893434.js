/**
 * Module: module_893434
 * Original ID: 893434
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.getColumnKey = function(e, n) {

    if ("key" in e  &&  void 0  ! ==   e.key  &&  null  ! ==   e.key) return e.key;
    if (e.dataIndex) return Array.isArray(e.dataIndex) ? e.dataIndex.join(".") : e.dataIndex;
    return n
},
n.getColumnPos = function(e, n) {

    return n ? "".concat(n, "-").concat(e) : "".concat(e)
},
n.renderColumnTitle = function(e, n) {

    if ("function"  ==  typeof e) return e(n);
    return e
}
}
