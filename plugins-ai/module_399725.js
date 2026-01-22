/**
 * Module: module_399725
 * Original ID: 399725
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = n(822736),
r = a(n(760779)),
l = n(403381);
t.default = (0, i.handleActions)((0, o.default)((0, o.default)((0, o.default)({
}, r.default.SELECT_CAMERA, (function(e, t) {

return t.payload ? Object.assign({
}, e, {

activeCamera: t.payload.selectIndex
}) : e
})), r.default.CHANGE_START_INDEX, (function(e, t) {

return t.payload ? Object.assign({
}, e, {

startIndex: t.payload.startIndex
}) : e
})), r.default.RESIZE_PAGE_LENGTH, (function(e, t) {

return t.payload ? Object.assign({
}, e, {

pageSize: t.payload.pageSize
}) : e
})), {

activeCamera: -1,
startIndex: 0,
pageSize: (0, l.getPageSize)()
})
}
