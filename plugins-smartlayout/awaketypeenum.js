/**
 * Module: AwakeTypeEnum
 * Original ID: 573714
 * Exports: PageComponent, Magic, ConfigTypeEnum, AwakeTypeEnum
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.modalContext = t.PageComponent = t.Magic = t.ConfigTypeEnum = t.AwakeTypeEnum = void 0;
var a = o(n(999944)),
i = o(n(684190)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.modalContext = React.createContext(void 0);
var d = t.PageComponent = function(e) {

    function t() {

        return (0, i.default)(this, t),
        c(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, a.default)(t)
}(React.Component);
d.pageInfo = {

    name: "BasePage",
    text: "Page基类"
},
d.dragModel = void 0;
t.AwakeTypeEnum = function(e) {

    return e[e.ImageModal = 1] = "ImageModal",
    e[e.TitleModal = 2] = "TitleModal",
    e[e.CardTips = 3] = "CardTips",
    e[e.BallonTips = 4] = "BallonTips",
    e[e.TeachingModal = 5] = "TeachingModal",
    e
}({
}),
t.ConfigTypeEnum = function(e) {

    return e[e.labels = 1] = "labels",
    e[e.functions = 2] = "functions",
    e
}({
}),
t.Magic = function(e) {

    return e.new = "u6tklt3u60yg",
    e.old = "61cd47b78148",
    e
}({
})
}
