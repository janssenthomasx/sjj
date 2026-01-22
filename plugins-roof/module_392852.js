/**
 * Module: module_392852
 * Original ID: 392852
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(332541)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(690294)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
p = a(n(541288)),
f = n(500992),
g = a(n(789286));

function h(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
n(86072);
t.default = function(e) {

    function t() {

        var e;
        (0, i.default)(this, t);
        for (var n = arguments.length, a = new Array(n), r = 0; r < n; r++) a[r] = arguments[r];
        return (e = h(this, t, [].concat(a))).rightViewModal = void 0,
        e
    }
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this,
            t = HSApp.App.getApp().layoutMgr;
            t.register("PropertyBar", $(".property-draggable")[0], !1, {

                type: "modal",
                component: this.rightViewModal
            }), t.addConstrain("ThumbnailView", "PropertyBar", (function(n) {

            var a = n.isModal,
            r = n.height,
            o = n.left,
            i = n.visibility;
            if (!1  ! ==   n.enableUpdate) {

                var s = document.documentElement.clientHeight - 50 - 16,
                l = function(t, n) {

                    e.rightViewModal.changePosition(null, t - 180), e.rightViewModal.setModalSize(null, s - t), !n  &&  e.rightViewModal.toggleExtendModel()
                };
            if (void 0  ! ==   a  &&  void 0   == =  i)
            if (a) l(-8), !e.rightViewModal.getSnappingStatus()  &&  e.rightViewModal.getToggleModelExtendsion()  &&  (e.rightViewModal.changeModalPosition(), e.rightViewModal.toggleExtendModel()), e.rightViewModal.showExtensionBtn(!1);
            else {

                var u = !1;
                e.rightViewModal.getToggleModelExtendsion()  &&  (u = !0), l(t.getPosition("ThumbnailView").height, u)
            }
        else void 0  ! ==   r  &&  l(r, !0), void 0  ! ==   o  &&  (o  >=  document.documentElement.clientWidth ? l(-8) : l(t.getPosition("ThumbnailView").height));
        if ("hidden"   == =  i) !e.rightViewModal.getSnappingStatus()  &&  e.rightViewModal.getToggleModelExtendsion()  &&  (e.rightViewModal.changeModalPosition(), e.rightViewModal.toggleExtendModel()), e.rightViewModal.showExtensionBtn(!1);
        else if ("visible"   == =  i) {

            if (!t.getPosition("ThumbnailView").isModal) {

                var c = t.getElementRef("ThumbnailView");
                e.rightViewModal.changeModalPosition(), e.rightViewModal.toggleExtendModel(), c.showToggleModalBtn(!1)
            }
        e.rightViewModal.showExtensionBtn(!0)
    }
}
})), t.addConstrain("Window", "PropertyBar", (function(n) {

if (!e.rightViewModal.getSnappingStatus()) {

    var a = n.height,
    r = t.getPosition("ThumbnailView").isModal,
    o = t.getPosition("ThumbnailView").left,
    i = t.getPosition("ThumbnailView").height;
    r ? i = 0 : o  >=  n.width  &&  (i = -8), void 0  ! ==   a  &&  a - 52 - 16 - i > 200  &&  e.rightViewModal.setModalSize(null, a - 52 - 16 - i)
}
}))
}
}, {

key: "componentWillUnmount",
value: function() {

    HSApp.App.getApp().layoutMgr.unregister("PropertyBar")
}
}, {

key: "getHeight",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    t = document.documentElement.clientHeight - 52 - 8 - e;
    return t > 200 ? t : 200
}
}, {

key: "getOptions",
value: function() {

    var e = this,
    t = this.props.item,
    n = HSApp.App.getApp(),
    a = HSApp.Util.EventTrack.instance();
    return {

        className: "property-draggable",
        initialWidth: 240,
        initialHeight: document.documentElement.clientHeight - 52 - 180 - 16,
        defaultPositionX: -8,
        defaultPositionY: 0,
        initialIsModal: !1,
        draggable: {

            onStart: function() {

                n.layoutMgr.activeModal("PropertyBar")
            },
        onStop: function(t, r) {

            var o = n.layoutMgr;
            "none"   == =  o.getPosition("ThumbnailView").display  &&  (r ? e.rightViewModal.showExtensionBtn(!0) : !1   == =  r  &&  e.rightViewModal.showExtensionBtn(!1)), o.deactiveModal("PropertyBar", r), a.track(HSApp.Util.EventGroupEnum.Propertybar, "move_attribute_panel_event", {

                env: HSApp.Util.Url.getQueryStrings().env  ||  "shejijia",
                IF_env: n.activeEnvironment.id
            })
    }
},
zoomable: {

    borderWidth: 8,
    height: function() {

        return {

            min: 200,
            max: e.getHeight()
        }
},
direction: ["top", "bottom"]
},
titleSetting: {

    title: t.label,
    className: "propertybar-title",
    extensionOptions: {

        maximize: {

            position: {

                default: {

                    y: -188
                }
        },
    size: {

        default: {

            setHeight: function() {

                return e.getHeight()
            }
    },
setHeight: function() {

    return n.layoutMgr.update("PropertyBar", {

        max: !0
    }), e.getHeight()
}
}
},
minimize: {

    position: {

        default: {

            y: -188
        },
    setPositionY: function() {

        var e = n.layoutMgr.getPosition("ThumbnailView");
        return (e.isModal ? -9 : e.height) - 180
    }
},
size: {

    default: {

        setHeight: function() {

            return e.getHeight(188)
        }
},
setHeight: function() {

    n.layoutMgr.update("PropertyBar", {

        min: !0
    });
var e = n.layoutMgr.getPosition("ThumbnailView").height,
t = document.documentElement.clientHeight - 52 - e - 16;
return t = t > 200 ? t : 200
}
}
}
},
onTitleChange: t.onTitleChange,
maxLength: t.maxLength,
editable: t.editable,
enableCloseBtn: !1,
customizedTitleContent: t.enableDetailsInfo  &&  d.default.createElement(g.default, {

    getCustomizedLargeViewData: t.getCustomizedLargeViewData,
    customizedLargeViewData: t.customizedLargeViewData,
    data: t.infoData
})
},
snapSetting: {

    snapoffset: 15,
    direction: "right",
    setPosition: function() {

        var e = n.layoutMgr,
        t = e.getPosition("ThumbnailView"),
        a = e.getElementRef("ThumbnailView").getToggleModalShowStatus(),
        r = t.isModal,
        o = t.display,
        i = t.height - 180;
        return !r  &&  "none"  ! ==   o  &&  a  ||  (i = -188), {

            x: -8,
            y: i
        }
},
setSize: function() {

    var t = n.layoutMgr,
    a = t.getPosition("ThumbnailView"),
    r = t.getElementRef("ThumbnailView"),
    o = r.getToggleModalShowStatus(),
    i = a.isModal,
    s = a.display,
    l = a.height,
    u = document.documentElement.clientHeight - 52 - l - 16,
    c = e.rightViewModal.getToggleModelExtendsion();
    return i  ||  "none"   == =  s  ||  !o ? (u = document.documentElement.clientHeight - 52 - 8, c  &&  e.rightViewModal.toggleExtendModel(c), "none"   == =  s  &&  o  &&  (r.toggleModalShow(!0), r.showToggleModalBtn(!0))) : c  ||  e.rightViewModal.toggleExtendModel(c), {

        height: u
    }
}
},
enableXScroll: !1,
enableYScroll: !1,
scrollYTip: !0,
enableToggleModal: !0,
onEnableClickCloseModal: function() {

    return !1
},
setClickModalZIndex: function(e) {

    e  &&  n.layoutMgr.activeModal("PropertyBar")
},
onToggle: function(e) {

    e ? n.layoutMgr.update("PropertyBar", {

        left: document.documentElement.clientWidth - 240
    }) : n.layoutMgr.update("PropertyBar", {

    left: document.documentElement.clientWidth
})
},
scrollType: "simple"
}
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.item,
    a = t.isReadonly,
    r = (n.label, n.items),
    i = n.id,
    s = n.floatItems,
    l = this.getOptions();
    return d.default.createElement(f.DraggableModal, (0, o.default)({
    }, l, {

    style: {

        position: "absolute",
        zIndex: 109,
        top: 238,
        right: 0
    },
ref: function(t) {

    e.rightViewModal = t
}
}), d.default.createElement(p.default, {

isReadonly: a,
items: r,
key: i,
floatItems: s
}))
}
}])
}(d.Component)
}
