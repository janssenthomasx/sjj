/**
 * Module: RemindModalContext
 * Original ID: 685904
 * Exports: RemindModalContext
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "AwakeTypeEnum", {

    enumerable: !0,
    get: function() {

        return r.AwakeTypeEnum
    }
}),
t.contentConfig = t.RemindModalContext = void 0,
t.useRemindModalContext = function() {

    return (0, c.useContext)(p)
};
var i = o(n(797560)),
r = n(573714),
l = n(953122),
s = n(398928),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
u = n(485164),
d = n(186033);
t.contentConfig = (0, i.default)((0, i.default)((0, i.default)((0, i.default)((0, i.default)({
}, r.AwakeTypeEnum.ImageModal, {

name: "图片弹框",
Component: s.ImageModal,
zIndex: 2009
}), r.AwakeTypeEnum.TitleModal, {

name: "文字弹框",
Component: s.ImageModal,
transitionDuration: 320,
zIndex: 2009
}), r.AwakeTypeEnum.CardTips, {

name: "卡片提示",
Component: l.CardTips,
closed: function(e) {

    (0, d.showCardTipsBallonTips)({

        theme: e.theme,
        targetRect: e.targetRect
    })
},
noRemind: function(e) {

    (0, d.showCardTipsBallonTips)({

        theme: e.theme,
        targetRect: e.targetRect
    })
},
transitionDuration: 280,
zIndex: 3001
}), r.AwakeTypeEnum.BallonTips, {

name: "气泡提示",
Component: u.BallonTips,
arrowClassName: "ballon-tips-arrow",
arrowSize: 12,
transitionDuration: 200,
zIndex: 3001
}), r.AwakeTypeEnum.TeachingModal, {

name: "教程弹框",
checkTeaching: !0
});
var p = t.RemindModalContext = c.default.createContext({
})
}
